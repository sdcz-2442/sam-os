"use client";

import {
  useEffect,
  useEffectEvent,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";
import { useReducedMotion } from "motion/react";
import { claudeSuggestions } from "@/content";
import { tr, tx } from "@/lib/i18n";
import { classifyPrompt, type ChatIntent } from "./chat-intent";
import MatrixRain from "./matrix-rain";
import { useOsLanguage } from "./os-i18n";

// A parody of the Claude app. Suggested questions get prepared answers about Sam;
// anything typed freely plays the easter eggs (greeting, agent, the Matrix).

type Phase =
  | "idle"
  | "thinking"
  | "answering"
  | "replied"
  | "erasing"
  | "rethinking"
  | "matrix"
  | "rain";

type ScriptLine = {
  text: string;
  reveal: "type" | "instant";
  holdMs: number;
};

// What a run plays: a suggested answer, a short direct reply, or the Matrix.
type Run = { kind: "suggestion"; answer: string } | { kind: "free"; intent: ChatIntent };

const ANSWER = `Here's a simple framework that works for almost anything:

1. Define the outcome. Write down, in one sentence, what "done" looks like.
2. Break it down. Split the work into steps you can finish in under an hour.
3. Start with the smallest step. Momentum beats motivation.
4. Review and adjust. After each step, ask what you learned and what to change.`;

// The answer is cut off mid sentence before it gets erased.
const ANSWER_CUTOFF = ANSWER.indexOf("Momentum");
if (ANSWER_CUTOFF < 0) {
  throw new Error('The Claude answer must include the word "Momentum".');
}

const MATRIX_SCRIPT: readonly ScriptLine[] = [
  { text: "Wake up, Neo...", reveal: "type", holdMs: 2600 },
  { text: "The Matrix has you...", reveal: "type", holdMs: 2600 },
  { text: "Follow the white rabbit.", reveal: "type", holdMs: 2400 },
  { text: "Knock, knock, Neo.", reveal: "instant", holdMs: 3200 },
];

const GREETING_REPLY = "Hi! I'm Sam's assistant. Pick a question below, or open Notes to meet her.";
const AGENT_REPLY = "Yes, I am.";

// The words that rotate while Claude "thinks".
const THINKING_WORDS = [
  "Pondering",
  "Flippering",
  "Basking on the ice floe",
  "Consulting Lily",
  "Sealing the deal",
  "Noodling",
  "Herding capybaras",
  "Splashing",
  "Clauding",
  "Synthesizing",
];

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
const MATRIX_LINE_GAP_MS = 500;

const BUSY_PHASES: readonly Phase[] = ["thinking", "answering", "erasing", "rethinking", "matrix"];
const MATRIX_PHASES: readonly Phase[] = ["matrix", "rain"];

const directReplyFor = (intent: ChatIntent) => {
  if (intent === "greeting") return GREETING_REPLY;
  if (intent === "agent") return AGENT_REPLY;
  return "";
};

const keystrokeDelay = (character: string) => {
  const jitter = 60 + Math.random() * 120;
  return character === "," || character === "." ? jitter + 220 : jitter;
};

const streamChunkSize = () => 2 + Math.floor(Math.random() * 4);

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

const ThinkingStatus = ({ animate }: { animate: boolean }) => {
  const [index, setIndex] = useState(() => Math.floor(Math.random() * THINKING_WORDS.length));
  useEffect(() => {
    if (!animate) return;
    const timer = window.setInterval(
      () => setIndex((current) => (current + 1) % THINKING_WORDS.length),
      THINKING_WORD_MS,
    );
    return () => window.clearInterval(timer);
  }, [animate]);
  return (
    <div role="status" className="flex items-center gap-2.5">
      <ClaudeSpark className="size-6 shrink-0" thinking={animate} />
      <span className="claude-shimmer text-[15px]">{THINKING_WORDS[index]}…</span>
    </div>
  );
};

const greetingFor = (hour: number) => (hour < 12 ? "morning" : hour < 18 ? "afternoon" : "evening");

const ClaudeApp = () => {
  const language = useOsLanguage();
  const reduceMotion = useReducedMotion() ?? false;
  const [phase, setPhase] = useState<Phase>("idle");
  const [draft, setDraft] = useState("");
  const [prompt, setPrompt] = useState("");
  const [run, setRun] = useState<Run>({ kind: "free", intent: "matrix" });
  const [answer, setAnswer] = useState("");
  const [matrixLine, setMatrixLine] = useState("");
  const [runId, setRunId] = useState(0);
  const [daytime] = useState(() => greetingFor(new Date().getHours()));
  const readReduceMotion = useEffectEvent(() => reduceMotion);

  useEffect(() => {
    if (runId === 0) return;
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

    const stream = async (text: string, until = text.length) => {
      if (isInstant) {
        setAnswer(text.slice(0, until));
        return;
      }
      for (let length = 0; length < until; ) {
        length = Math.min(until, length + streamChunkSize());
        setAnswer(text.slice(0, length));
        await wait(STREAM_TICK_MS);
      }
    };

    const eraseAnswer = async () => {
      if (isInstant) {
        setAnswer("");
        return;
      }
      for (let length = ANSWER_CUTOFF; length > 0; ) {
        length = Math.max(0, length - ERASE_CHUNK);
        setAnswer(ANSWER.slice(0, length));
        await wait(ERASE_TICK_MS);
      }
    };

    const typeMatrixLine = async (line: ScriptLine) => {
      if (isInstant || line.reveal === "instant") {
        setMatrixLine(line.text);
        return;
      }
      for (let length = 1; length <= line.text.length; length += 1) {
        await wait(keystrokeDelay(line.text[length - 1]));
        setMatrixLine(line.text.slice(0, length));
      }
    };

    const typeReply = async (reply: string) => {
      setPhase("answering");
      if (isInstant) {
        setAnswer(reply);
      } else {
        for (let length = 1; length <= reply.length; length += 1) {
          setAnswer(reply.slice(0, length));
          await wait(REPLY_TICK_MS);
        }
      }
      setPhase("replied");
    };

    const playConversation = async () => {
      if (run.kind === "suggestion") {
        await wait(SUGGESTION_THINKING_MS);
        setPhase("answering");
        await stream(run.answer);
        setPhase("replied");
        return;
      }
      await wait(THINKING_MS);
      const reply = directReplyFor(run.intent);
      if (reply !== "") {
        await typeReply(reply);
        return;
      }
      setPhase("answering");
      await stream(ANSWER, ANSWER_CUTOFF);
      await wait(ANSWER_HOLD_MS);
      setPhase("erasing");
      await eraseAnswer();
      setPhase("rethinking");
      await wait(RETHINKING_MS);
      setPhase("matrix");
      await wait(THEME_SHIFT_MS);
      for (const line of MATRIX_SCRIPT) {
        await typeMatrixLine(line);
        await wait(line.holdMs);
        setMatrixLine("");
        await wait(MATRIX_LINE_GAP_MS);
      }
      setPhase("rain");
    };

    playConversation();
    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, [run, runId]);

  const isBusy = BUSY_PHASES.includes(phase);
  const isMatrix = MATRIX_PHASES.includes(phase);
  const hasConversation = prompt !== "";
  const isThinking = phase === "thinking" || phase === "rethinking";
  const isStreaming = phase === "answering" || phase === "erasing";
  const showAnswer = isStreaming || phase === "replied";
  const canSend = !isBusy && draft.trim() !== "";

  const start = (nextPrompt: string, nextRun: Run) => {
    setPrompt(nextPrompt);
    setRun(nextRun);
    setDraft("");
    setAnswer("");
    setMatrixLine("");
    setPhase("thinking");
    setRunId((current) => current + 1);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!canSend) return;
    const nextPrompt = draft.trim();
    start(nextPrompt, { kind: "free", intent: classifyPrompt(nextPrompt) });
  };

  const askSuggestion = (id: string) => {
    if (isBusy) return;
    const suggestion = claudeSuggestions.find((entry) => entry.id === id);
    if (!suggestion) return;
    start(tr(suggestion.question, language), { kind: "suggestion", answer: tr(suggestion.answer, language) });
  };

  const handleNewChat = () => {
    setPrompt("");
    setDraft("");
    setRun({ kind: "free", intent: "matrix" });
    setAnswer("");
    setMatrixLine("");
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
              {isThinking && <ThinkingStatus animate={!reduceMotion} />}
              {showAnswer && (
                <div className="flex items-start gap-3">
                  {!isMatrix && <ClaudeSpark className="mt-1 size-5 shrink-0" thinking={isStreaming && !reduceMotion} />}
                  <p className="font-serif whitespace-pre-wrap text-[16px] leading-7 group-data-[theme=matrix]:font-mono">
                    {answer}
                  </p>
                </div>
              )}
              {phase === "replied" && run.kind === "suggestion" && <div className="mt-5">{chips}</div>}
              {phase === "matrix" && (
                <p className="[text-shadow:0_0_6px_rgba(61,255,122,0.55)]">
                  <span>{matrixLine}</span>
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
          Claude can make mistakes. Please double-check responses.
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
            <span className="pointer-coarse:hidden">press enter to wake up again</span>
            <span className="hidden pointer-coarse:inline">tap to wake up again</span>
          </span>
        </button>
      )}
    </div>
  );
};

export default ClaudeApp;
