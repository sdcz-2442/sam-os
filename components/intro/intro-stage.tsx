"use client";

import { useEffect, useState } from "react";
import { flushSync } from "react-dom";
import { introTimeAt, INTRO_TIMES, type IntroTime } from "@/content";
import type { Language } from "@/lib/i18n";
import IntroFilm, { INTRO_FILM } from "./intro-film";

declare global {
  interface Window {
    // Set by scripts/intro-video.mjs before the page loads: no playback, it seeks.
    __introControlled?: boolean;
    __introSeek?: (ms: number, time: IntroTime) => Promise<void>;
    __introInfo?: typeof INTRO_FILM;
  }
}

const nextFrame = () => new Promise<void>((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => resolve())));

// /intro/<language> plays the film in real time, looping (add ?time=night to
// see another greeting). The recording script takes over and seeks instead.
export default function IntroStage({ language }: { language: Language }) {
  const [frame, setFrame] = useState<{ t: number; time: IntroTime }>({ t: 0, time: "morning" });

  useEffect(() => {
    window.__introInfo = INTRO_FILM;
    window.__introSeek = async (ms, time) => {
      flushSync(() => setFrame({ t: ms, time }));
      await nextFrame();
    };
    if (window.__introControlled) return;
    const asked = new URLSearchParams(window.location.search).get("time");
    const time = INTRO_TIMES.find((entry) => entry === asked) ?? introTimeAt(new Date().getHours());
    const started = performance.now();
    let handle = 0;
    const tick = (now: number) => {
      setFrame({ t: (now - started) % INTRO_FILM.durationMs, time });
      handle = requestAnimationFrame(tick);
    };
    handle = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(handle);
  }, []);

  return <IntroFilm t={frame.t} time={frame.time} language={language} />;
}
