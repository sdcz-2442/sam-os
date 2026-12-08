"use client";

import { useEffect, useEffectEvent, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { useReducedMotion } from "motion/react";
import { claudeSuggestions } from "@/content";
import { trackEvent } from "@/lib/analytics";
import { tr, tx, type Language } from "@/lib/i18n";
import { classifyPrompt, type ChatIntent } from "./chat-intent";
import {
  AGENT_REPLY,
  DISCLAIMER,
  FREE_ANSWER,
  GREETING_REPLY,
  MATRIX_LINES,
  THINKING_WORDS,
  WAKE_UP,
} from "./claude-copy";
import MatrixRain from "./matrix-rain";
import { useOsLanguage } from "./os-i18n";

// A parody of the Claude app. Suggested questions get prepared answers about Sam;
// anything typed freely plays the easter eggs (greeting, agent, the Matrix).
// Every text comes from the current language at render time, so switching the
// language mid answer changes the words without restarting the animation.

type Phase =
  | "idle"
  | "thinking"
  | "answering"
  | "replied"
  | "erasing"
  | "rethinking"
  | "matrix"
  | "rain";

// What a run plays: a suggested answer, or something typed freely.
type Run = { kind: "suggestion"; id: string } | { kind: "free"; intent: ChatIntent; prompt: string };

const THINKING_MS = 3600;
const SUGGESTION_THINKING_MS = 2200;
const THINKING_WORD_MS = 1100;
const REPLY_TICK_MS = 55;
const STREAM_TICK_MS = 28;
const ANSWER_HOLD_MS = 700;
const ERASE_TICK_MS = 10;
const ERASE_CHUNK = 3;
const RETHINKING_MS = 2600;
const THEME_SHIFT_MS = 1600;
const MATRIX_HOLD_MS = [2600, 2600, 2400, 3200];
const MATRIX_LINE_GAP_MS = 500;

const BUSY_PHASES: readonly Phase[] = ["thinking", "answering", "erasing", "rethinking", "matrix"];
const MATRIX_PHASES: readonly Phase[] = ["matrix", "rain"];

const keystrokeDelay = (character: string | undefined) => {
  const jitter = 60 + Math.random() * 120;
  return character === "," || character === "." ? jitter + 220 : jitter;
};

const streamChunkSize = () => 2 + Math.floor(Math.random() * 4);

// The answer text of a run in a language. The free Matrix run streams only up
// to its cutoff before it gets erased.
const answerFor = (run: Run, language: Language) => {
  if (run.kind === "suggestion") {
    const suggestion = claudeSuggestions.find((entry) => entry.id === run.id);
    return { text: suggestion ? tr(suggestion.answer, language) : "", limit: Infinity, typed: false };
  }
  if (run.intent === "greeting") return { text: tr(GREETING_REPLY, language), limit: Infinity, typed: true };
  if (run.intent === "agent") return { text: tr(AGENT_REPLY, language), limit: Infinity, typed: true };
  const { text, cutoff } = tr(FREE_ANSWER, language);
  const index = text.indexOf(cutoff);
  return { text, limit: index > 0 ? index : text.length, typed: false };
};

// The Claude spark: rays of slightly different length around a centre.
const SPARK_RAYS: ReadonlyArray<[number, number]> = [
  [0, 46], [27, 40], [55, 44], [86, 38], [113, 45], [142, 40],
  [171, 44], [199, 39], [228, 46], [258, 40], [287, 44], [316, 39],
];

export const ClaudeSpark = ({ className, thinking = false }: { className?: string; thinking?: boolean }) => (
  <svg
    viewBox="-50 -50 100 100"
    aria-hidden="true"
    className={`${className ?? ""} ${thinking ? "claude-spark-thinking" : ""}`}
    fill="#d97757"
  >
    {SPARK_RAYS.map(([angle, length]) => (
      <rect key={angle} x={-4.2} y={-length} width={8.4} height={length} rx={4.2} transform={`rotate(${angle})`} />
    ))}
  </svg>
);

const SendIcon = () => (
  <svg viewBox="0 0 20 20" aria-hidden="true" className="size-4 fill-none stroke-current">
    <path d="M10 15.5v-11M5 9l5-5 5 5" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const StopIcon = () => <span aria-hidden="true" className="block size-2.5 rounded-[2px] bg-current" />;

const NewChatIcon = () => (
  <svg viewBox="0 0 20 20" aria-hidden="true" className="size-5 fill-none stroke-current">
    <path d="M10 4.5v11M4.5 10h11" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);


const ThinkingStatus = ({ animate, language }: { animate: boolean; language: Language }) => {
  const words = tr(THINKING_WORDS, language);
  const [index, setIndex] = useState(() => Math.floor(Math.random() * 10));
  useEffect(() => {
    if (!animate) return;
    const timer = window.setInterval(() => setIndex((current) => current + 1), THINKING_WORD_MS);
    return () => window.clearInterval(timer);
  }, [animate]);
  return (
    <div role="status" className="flex items-center gap-2.5">
      <ClaudeSpark className="size-6 shrink-0" thinking={animate} />
      <span className="claude-shimmer text-[15px]">{words[index % words.length]}…</span>
    </div>
  );
};

const greetingFor = (hour: number) => (hour < 12 ? "morning" : hour < 18 ? "afternoon" : "evening");

const ClaudeApp = () => {
  const language = useOsLanguage();
  const reduceMotion = useReducedMotion() ?? false;
  const [phase, setPhase] = useState<Phase>("idle");
  const [draft, setDraft] = useState("");
  const [run, setRun] = useState<Run | null>(null);
  // How much of the answer and of the current Matrix line is visible.
  const [answerLength, setAnswerLength] = useState(0);
  const [matrixLine, setMatrixLine] = useState(-1);
  const [matrixLength, setMatrixLength] = useState(0);
  const [runId, setRunId] = useState(0);
  const [daytime] = useState(() => greetingFor(new Date().getHours()));
  const readReduceMotion = useEffectEvent(() => reduceMotion);

  // The animation loop reads the texts of the current language through this ref.
  const languageRef = useRef(language);
  useEffect(() => {
    languageRef.current = language;
  }, [language]);

  useEffect(() => {
    if (runId === 0 || !run) return;
    const timers = new Set<number>();
    const wait = (milliseconds: number) =>
      new Promise<void>((resolve) => {
        const timer = window.setTimeout(() => {
          timers.delete(timer);
          resolve();
        }, milliseconds);
        timers.add(timer);
      });
    const isInstant = readReduceMotion();
    const target = () => {
      const { text, limit } = answerFor(run, languageRef.current);
      return Math.min(text.length, limit);
    };

    const stream = async (typed: boolean) => {
      if (isInstant) {
        setAnswerLength(target());
        return;
      }
      for (let length = 0; length < target(); ) {
        length = Math.min(target(), length + (typed ? 1 : streamChunkSize()));
        setAnswerLength(length);
        await wait(typed ? REPLY_TICK_MS : STREAM_TICK_MS);
      }
    };

    const erase = async () => {
      if (isInstant) {
        setAnswerLength(0);
        return;
      }
      for (let length = target(); length > 0; ) {
        length = Math.max(0, length - ERASE_CHUNK);
        setAnswerLength(length);
        await wait(ERASE_TICK_MS);
      }
    };

    const typeMatrixLine = async (index: number) => {
      setMatrixLine(index);
      const line = () => tr(MATRIX_LINES, languageRef.current)[index] ?? "";
      const isLast = index === tr(MATRIX_LINES, languageRef.current).length - 1;
      if (isInstant || isLast) {
        setMatrixLength(Infinity);
        return;
      }
      for (let length = 1; length <= line().length; length += 1) {
        await wait(keystrokeDelay(line()[length - 1]));
        setMatrixLength(length);
      }
    };

    const play = async () => {
      if (run.kind === "suggestion") {
        await wait(SUGGESTION_THINKING_MS);
        setPhase("answering");
        await stream(false);
        setPhase("replied");
        return;
      }
      await wait(THINKING_MS);
      const { typed } = answerFor(run, languageRef.current);
      if (run.intent !== "matrix") {
        setPhase("answering");
        await stream(typed);
        setPhase("replied");
        return;
      }
      setPhase("answering");
      await stream(false);
      await wait(ANSWER_HOLD_MS);
      setPhase("erasing");
      await erase();
      setPhase("rethinking");
      await wait(RETHINKING_MS);
      setPhase("matrix");
      await wait(THEME_SHIFT_MS);
      for (let index = 0; index < MATRIX_HOLD_MS.length; index += 1) {
        await typeMatrixLine(index);
        await wait(MATRIX_HOLD_MS[index]);
        setMatrixLine(-1);
        setMatrixLength(0);
        await wait(MATRIX_LINE_GAP_MS);
      }
      setPhase("rain");
    };

    play();
    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, [run, runId]);

  const isBusy = BUSY_PHASES.includes(phase);
  const isMatrix = MATRIX_PHASES.includes(phase);
  const hasConversation = run !== null;
  const isThinking = phase === "thinking" || phase === "rethinking";
  const isStreaming = phase === "answering" || phase === "erasing";
  const showAnswer = isStreaming || phase === "replied";
  const canSend = !isBusy && draft.trim() !== "";

  // What is on screen, always in the current language.
  const prompt = !run
    ? ""
    : run.kind === "free"
      ? run.prompt
      : tr(claudeSuggestions.find((entry) => entry.id === run.id)?.question ?? GREETING_REPLY, language);
  // A finished answer shows in full, even if the language changed to a longer one.
  const answer = run ? answerFor(run, language).text.slice(0, phase === "replied" ? undefined : answerLength) : "";
  const matrixText =
    matrixLine >= 0 ? (tr(MATRIX_LINES, language)[matrixLine] ?? "").slice(0, matrixLength) : "";

  const start = (nextRun: Run) => {
    // Only the suggestion or the kind of question, never what was typed.
    trackEvent("claude_question", nextRun.kind === "suggestion" ? { suggestion: nextRun.id } : { intent: nextRun.intent });
    setRun(nextRun);
    setDraft("");
    setAnswerLength(0);
    setMatrixLine(-1);
    setMatrixLength(0);
    setPhase("thinking");
    setRunId((current) => current + 1);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!canSend) return;
    const nextPrompt = draft.trim();
    start({ kind: "free", intent: classifyPrompt(nextPrompt), prompt: nextPrompt });
  };

  const askSuggestion = (id: string) => {
    if (isBusy) return;
    start({ kind: "suggestion", id });
  };

  const handleNewChat = () => {
    setRun(null);
    setDraft("");
    setAnswerLength(0);
    setMatrixLine(-1);
    setMatrixLength(0);
    setPhase("idle");
    setRunId(0);
  };

  const greeting = {
    morning: tx(language, "Guten Morgen", "Good morning", "Buenos días", "Bon dia", "Buongiorno"),
    afternoon: tx(language, "Guten Tag", "Good afternoon", "Buenas tardes", "Bona tarda", "Buon pomeriggio"),
    evening: tx(language, "Guten Abend", "Good evening", "Buenas noches", "Bona nit", "Buonasera"),
  }[daytime];
  const placeholder = tx(
    language,
    "Wie kann ich dir heute helfen?",
    "How can I help you today?",
    "¿En qué puedo ayudarte hoy?",
    "En què et puc ajudar avui?",
    "Come posso aiutarti oggi?",
  );

  const chips = (
    <div className="flex flex-wrap justify-center gap-2">
      {claudeSuggestions.map((suggestion) => (
        <button
          key={suggestion.id}
          type="button"
          disabled={isBusy}
          onClick={() => askSuggestion(suggestion.id)}
          className="rounded-lg border border-[#1f1e1d]/15 bg-white/60 px-3 py-1.5 text-[13px] text-[#3d3929] transition-colors hover:bg-[#f0eee6] disabled:opacity-40 group-data-[theme=matrix]:border-[#3dff7a]/30 group-data-[theme=matrix]:bg-transparent group-data-[theme=matrix]:text-[#3dff7a]"
        >
          {tr(suggestion.question, language)}
        </button>
      ))}
    </div>
  );

  return (
    <div
      data-theme={isMatrix ? "matrix" : "light"}
      data-follows-keyboard
      className="claude-app group relative flex h-full min-h-[320px] w-full flex-col overflow-hidden bg-[#faf9f5] text-[15px] leading-7 text-[#141413] transition-colors duration-[1400ms] [font-family:ui-sans-serif,-apple-system,BlinkMacSystemFont,'Segoe_UI',sans-serif] max-[700px]:min-h-0 data-[theme=matrix]:bg-black data-[theme=matrix]:font-mono data-[theme=matrix]:text-[#3dff7a]"
    >
      <header className="flex h-12 shrink-0 items-center justify-between px-3">
        <span className="flex items-center gap-2 px-2 py-1 text-[17px] font-medium tracking-tight">
          Claude
        </span>
        <button
          type="button"
          aria-label="New chat"
          onClick={handleNewChat}
          className="grid size-9 place-items-center rounded-lg text-[#73726c] transition-colors hover:bg-black/5 group-data-[theme=matrix]:text-[#3dff7a]"
        >
          <NewChatIcon />
        </button>
      </header>

      <main className="min-h-0 flex-1 overflow-y-auto pb-[var(--keyboard-overlap,0px)]">
        {hasConversation ? (
          <div className="mx-auto flex w-full max-w-[680px] flex-col gap-5 px-5 py-6">
            <p className="ml-auto max-w-[80%] rounded-xl bg-[#f0eee6] px-4 py-2 break-words whitespace-pre-wrap transition-colors duration-[1400ms] group-data-[theme=matrix]:border group-data-[theme=matrix]:border-[#3dff7a]/30 group-data-[theme=matrix]:bg-[#03140a]">
              {prompt}
            </p>
            <div aria-live="polite" className="min-h-7">
              {isThinking && <ThinkingStatus animate={!reduceMotion} language={language} />}
              {showAnswer && (
                <div className="flex items-start gap-3">
                  {!isMatrix && <ClaudeSpark className="mt-1 size-5 shrink-0" thinking={isStreaming && !reduceMotion} />}
                  <p className="font-serif whitespace-pre-wrap text-[16px] leading-7 group-data-[theme=matrix]:font-mono">
                    {answer}
                  </p>
                </div>
              )}
              {phase === "replied" && run?.kind === "suggestion" && <div className="mt-5">{chips}</div>}
              {phase === "matrix" && (
                <p className="[text-shadow:0_0_6px_rgba(61,255,122,0.55)]">
                  <span>{matrixText}</span>
                  <span
                    aria-hidden="true"
                    className="ml-px inline-block h-[1.1em] w-[0.6em] translate-y-[0.2em] animate-[matrix-cursor-blink_1.05s_steps(1)_infinite] bg-[#3dff7a] shadow-[0_0_8px_rgba(61,255,122,0.7)]"
                  />
                </p>
              )}
            </div>
          </div>
        ) : (
          <div className="grid h-full place-items-center px-5">
            <div className="flex flex-col items-center gap-6">
              <h2 className="flex items-center gap-3 text-center font-serif text-[30px] leading-tight font-normal text-[#141413]">
                <ClaudeSpark className="size-8" />
                {greeting}
              </h2>
              {chips}
            </div>
          </div>
        )}
      </main>

      <form
        autoComplete="off"
        onSubmit={handleSubmit}
        className="relative z-[1] mx-auto w-full max-w-[720px] shrink-0 translate-y-[calc(var(--keyboard-overlap,0px)*-1)] bg-[#faf9f5] px-4 pb-2 transition-colors duration-[1400ms] group-data-[theme=matrix]:bg-black"
      >
        <div className="flex items-center gap-2 rounded-2xl border border-[#1f1e1d]/15 bg-white py-2 pr-2 pl-4 shadow-[0_2px_10px_rgba(0,0,0,0.04)] transition-colors duration-[1400ms] group-data-[theme=matrix]:border-[#3dff7a]/30 group-data-[theme=matrix]:bg-black group-data-[theme=matrix]:shadow-none">
          <input
            type="text"
            value={draft}
            onChange={(event: ChangeEvent<HTMLInputElement>) => setDraft(event.target.value)}
            disabled={isBusy}
            autoComplete="off"
            autoCapitalize="sentences"
            enterKeyHint="send"
            spellCheck
            aria-label="Message Claude"
            placeholder={placeholder}
            className="min-w-0 flex-1 bg-transparent py-1.5 text-base outline-none placeholder:text-[#a3a29b] disabled:cursor-not-allowed group-data-[theme=matrix]:placeholder:text-[#3dff7a]/40"
          />
          <button
            type="submit"
            disabled={!canSend}
            data-busy={isBusy || undefined}
            aria-label={isBusy ? "Responding" : "Send message"}
            className="grid size-8 shrink-0 place-items-center rounded-lg bg-[#c96442] text-white transition-opacity disabled:opacity-40 data-busy:opacity-100 group-data-[theme=matrix]:bg-[#3dff7a] group-data-[theme=matrix]:text-black"
          >
            {isBusy ? <StopIcon /> : <SendIcon />}
          </button>
        </div>
        <p className="py-2 text-center text-xs text-[#73726c] group-data-[theme=matrix]:text-[#3dff7a]/50">
          {tr(DISCLAIMER, language)}
        </p>
      </form>

      {phase === "rain" && (
        <button
          type="button"
          autoFocus
          aria-label="Wake up again: start a new chat"
          onClick={handleNewChat}
          className="absolute inset-0 z-10 cursor-pointer bg-black focus:outline-none"
        >
          <MatrixRain isAnimated={!reduceMotion} />
          <span className="absolute right-4 bottom-3 left-4 text-right font-mono text-xs text-[#3dff7a]/50">
            <span className="pointer-coarse:hidden">{tr(WAKE_UP, language).key}</span>
            <span className="hidden pointer-coarse:inline">{tr(WAKE_UP, language).tap}</span>
          </span>
        </button>
      )}
    </div>
  );
};

export default ClaudeApp;
