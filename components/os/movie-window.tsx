"use client";

import { CustomVideo } from "@/components/hoc/CustomVideo";
import { asset } from "@/lib/asset";

export const INTRO_MOVIE = {
  label: "Intro.mov",
  // TODO(sam): record the intro video (60 to 90 s) and a cover frame.
  src: asset("/sam/intro.mp4"),
  poster: asset("/sam/intro-cover.svg"),
} as const;

// QuickTime-style player for Intro.mov. CustomVideo owns the analytics events.
export default function MoviePlayer({ onPlay }: { onPlay: () => void }) {
  return (
    <div className="movie-player">
      <CustomVideo
        src={INTRO_MOVIE.src}
        poster={INTRO_MOVIE.poster}
        title={INTRO_MOVIE.label}
        controls
        playsInline
        preload="metadata"
        onPlay={onPlay}
      />
    </div>
  );
}
