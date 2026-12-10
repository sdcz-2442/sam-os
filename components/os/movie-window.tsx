"use client";

import { useState } from "react";
import { CustomVideo } from "@/components/hoc/CustomVideo";
import { introPosterSrc, introTimeAt, introVideoSrc } from "@/content";
import { asset } from "@/lib/asset";
import { useOsLanguage } from "./os-i18n";

export const INTRO_MOVIE = {
  label: "Intro.mov",
  // The seal on the desktop icon; the player shows the film's own cover.
  icon: asset("/sam/intro-cover.svg"),
} as const;

// The YouTube app lists the same film as Sam's first upload.
export const INTRO_VIDEO_ID = "local:intro";

type IntroVideoProps = Omit<React.ComponentProps<typeof CustomVideo>, "src" | "poster">;

// Intro.mov in the visitor's language. The greeting slide follows their clock,
// so the time of day is read once when the player opens (scripts/intro-video.mjs
// records one file per language and time of day).
export function IntroVideo(props: IntroVideoProps) {
  const language = useOsLanguage();
  const [time] = useState(() => introTimeAt(new Date().getHours()));
  return <CustomVideo src={introVideoSrc(language, time)} poster={introPosterSrc(language)} {...props} />;
}

// QuickTime-style player for Intro.mov. CustomVideo owns the analytics events.
export default function MoviePlayer({ onPlay }: { onPlay: () => void }) {
  return (
    <div className="movie-player">
      <IntroVideo title={INTRO_MOVIE.label} controls autoPlay playsInline preload="auto" onPlay={onPlay} />
    </div>
  );
}
