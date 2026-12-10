"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { useRouter } from "next/navigation";
import { profile } from "@/content";
import { asset } from "@/lib/asset";
import { HTML_LANG, tx, type Language } from "@/lib/i18n";
import { openMail } from "@/lib/mail";
import { useOsLanguage } from "./os-i18n";
import "./blue-screen.css";

// The one SamOS blue screen. Real crashes (app/error.tsx, app/global-error.tsx
// through CrashScreen) and the fake 404 behind the Window menu (app/window)
// all render this component, so they always look the same. Change the look
// here, never in a copy.

const COLLECT_MS = 2400;

const copy = (language: Language) => ({
  title: tx(
    language,
    "SamOS ist auf ein Problem gestossen und muss neu starten.",
    "SamOS ran into a problem and needs to restart.",
    "SamOS ha tenido un problema y tiene que reiniciarse.",
    "SamOS ha tingut un problema i s'ha de reiniciar.",
    "SamOS ha avuto un problema e deve riavviarsi.",
  ),
  collecting: tx(
    language,
    "Wir sammeln ein paar Fehlerinfos, dann kannst du neu starten.",
    "We're just collecting some error info, then you can restart.",
    "Estamos recopilando información del error; después podrás reiniciar.",
    "Estem recollint informació de l'error; després podràs reiniciar.",
    "Stiamo raccogliendo alcune informazioni sull'errore, poi potrai riavviare.",
  ),
  complete: tx(language, "abgeschlossen", "complete", "completado", "completat", "completato"),
  notYou: tx(
    language,
    "Du hast nichts falsch gemacht.",
    "It wasn't you.",
    "No ha sido culpa tuya.",
    "No ha estat culpa teva.",
    "Non è colpa tua.",
  ),
  tellSam: tx(
    language,
    "Passiert es wieder? Sag es Sam.",
    "If it happens again, tell Sam.",
    "Si vuelve a pasar, díselo a Sam.",
    "Si torna a passar, digues-ho a la Sam.",
    "Se succede di nuovo, dillo a Sam.",
  ),
  stopCode: tx(language, "Stoppcode", "Stop code", "Código de parada", "Codi d'aturada", "Codice di arresto"),
  restart: tx(language, "Neu starten", "Restart", "Reiniciar", "Reinicia", "Riavvia"),
  anyKey: tx(
    language,
    "oder drück eine beliebige Taste",
    "or press any key",
    "o pulsa cualquier tecla",
    "o prem qualsevol tecla",
    "o premi un tasto qualsiasi",
  ),
});

// "SecurityError" -> "SECURITY_ERROR"; anything that is not an Error gets a generic code.
export const stopCode = (error: unknown) => {
  const name = error instanceof Error && error.name !== "Error" ? error.name : "SAMOS_WINDOW_CRASHED";
  return name
    .replace(/([a-z0-9])([A-Z])/g, "$1_$2")
    .replace(/[^A-Za-z0-9_]/g, "_")
    .toUpperCase();
};

const digestOf = (error: unknown) => {
  if (typeof error !== "object" || error === null) return undefined;
  const digest = (error as { digest?: unknown }).digest;
  return typeof digest === "string" ? digest : undefined;
};

// Keys that should keep their usual job instead of restarting.
const IGNORED_KEYS = new Set(["Tab", "Shift", "Control", "Alt", "Meta", "CapsLock", "Escape"]);

export default function BlueScreen({
  code,
  detail,
  onRestart,
}: {
  // Shown as "Stop code: CODE (detail)" and used in the mail subject.
  code: string;
  detail?: string;
  onRestart: () => void;
}) {
  const language = useOsLanguage();
  const text = copy(language);
  const reduceMotion = useReducedMotion();
  const [progress, setProgress] = useState(0);
  const shown = reduceMotion ? 100 : progress;
  const done = shown >= 100;
  const restartRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (reduceMotion) return;
    const started = performance.now();
    const timer = window.setInterval(() => {
      // Uneven steps, like a real crash dump.
      const linear = Math.min(1, (performance.now() - started) / COLLECT_MS);
      const next = Math.min(100, Math.round(linear * linear * (3 - 2 * linear) * 100));
      setProgress(next);
      if (next >= 100) window.clearInterval(timer);
    }, 180);
    return () => window.clearInterval(timer);
  }, [reduceMotion]);

  useEffect(() => {
    document.documentElement.lang = HTML_LANG[language];
  }, [language]);

  const restartRefCallback = useRef(onRestart);
  useEffect(() => {
    restartRefCallback.current = onRestart;
  });

  useEffect(() => {
    if (!done) return;
    restartRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (IGNORED_KEYS.has(event.key) || event.metaKey || event.ctrlKey || event.altKey) return;
      // Enter and Space already press the focused button.
      const pressesTarget = event.key === "Enter" || event.key === " ";
      if (pressesTarget && (event.target instanceof HTMLButtonElement || event.target instanceof HTMLAnchorElement)) return;
      event.preventDefault();
      restartRefCallback.current();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [done]);

  const mailto = `mailto:${profile.email}?subject=${encodeURIComponent(`SamOS ${text.stopCode}: ${code}`)}`;

  return (
    <main className="bsod" lang={HTML_LANG[language]}>
      <div className="bsod-inner">
        <p className="bsod-face" aria-hidden="true">
          :(
        </p>
        <h1 className="bsod-title" role="alert">
          {text.title}
        </h1>
        <p className="bsod-line">{text.collecting}</p>
        <p className="bsod-progress" aria-live="polite">
          {shown}% {text.complete}
        </p>

        <div className="bsod-details">
          <img className="bsod-seal" src={asset("/os/seal/seal_color.svg")} alt="" />
          <div>
            <p>
              {text.notYou}{" "}
              <a
                href={mailto}
                onClick={(event) => {
                  event.preventDefault();
                  openMail(mailto);
                }}
              >
                {text.tellSam}
              </a>
            </p>
            <p className="bsod-code">
              {text.stopCode}: {code}
              {detail ? ` (${detail})` : null}
            </p>
          </div>
        </div>

        <div className={`bsod-actions${done ? " is-ready" : ""}`}>
          <button ref={restartRef} type="button" className="bsod-restart" onClick={onRestart} disabled={!done}>
            {text.restart}
          </button>
          <span className="bsod-any-key">{text.anyKey}</span>
        </div>
      </div>
    </main>
  );
}

// A first restart only renders the crashed part again; if that crashes too,
// the next restart reloads the page.
let restarts = 0;

// For error boundaries: stop code from the error, restart through retry().
export function CrashScreen({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);
  const restart = () => {
    restarts += 1;
    if (restarts > 1) window.location.reload();
    else retry();
  };
  return <BlueScreen code={stopCode(error)} detail={digestOf(error)} onRestart={restart} />;
}

// The Window menu's joke: a 404 dressed as a crash. Restart goes to the desktop.
export function WindowNotFoundScreen() {
  const router = useRouter();
  return <BlueScreen code="WINDOW_NOT_FOUND" detail="404" onRestart={() => router.push("/")} />;
}
