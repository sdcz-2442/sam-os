"use client";

import { useEffect, useMemo, useRef } from "react";
import { trackVideoEvent } from "@/lib/analytics";

import { asset } from "@/lib/asset";

interface CustomVideoProps extends React.VideoHTMLAttributes<HTMLVideoElement> {
  src: string;
  poster?: string;
  title?: string;
}

export const CustomVideo = ({
  src,
  poster = "",
  title,
  onPlay,
  onPause,
  onClick,
  onTimeUpdate,
  onEnded,
  onVolumeChange,
  autoPlay = false,
  ...props
}: CustomVideoProps) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const wasMutedRef = useRef(true);

  const finalSrc = asset(src);

  const trackedMilestones = useRef(new Set<number>());
  const startMuted = props.muted ?? false;

  // autoPlay: start as soon as the player is on screen. Players open from a
  // click, so the browser normally lets them start with sound; if it refuses,
  // start muted and let the visitor unmute. Videos passed `muted` stay muted.
  // Leaving the screen pauses the video, coming back resumes it, but only when
  // it was this observer that paused it.
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !autoPlay) return;

    let started = false;
    let pausedOffScreen = false;

    const start = () => {
      started = true;
      video.muted = startMuted;
      wasMutedRef.current = startMuted;
      video.play().catch((error: unknown) => {
        if (startMuted || (error as DOMException | null)?.name !== "NotAllowedError") return;
        video.muted = true;
        wasMutedRef.current = true;
        video.play().catch(() => {});
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            if (!started) start();
            else if (pausedOffScreen) video.play().catch(() => {});
            pausedOffScreen = false;
          } else if (!video.paused) {
            pausedOffScreen = true;
            video.pause();
          }
        }
      },
      { threshold: 0.25 },
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, [autoPlay, finalSrc, startMuted]);

  const videoName = useMemo(() => {
    if (title) return title;
    const cleanSrc = src.split("/").pop() ?? src;
    return cleanSrc;
  }, [src, title]);

  const getVideoMetrics = () => {
    const video = videoRef.current;

    if (!video) {
      return {
        video_title: videoName,
        video_url: finalSrc,
      };
    }

    return {
      video_title: videoName,
      video_url: finalSrc,
      video_duration: Number.isFinite(video.duration)
        ? Math.round(video.duration)
        : undefined,
      video_current_time: Math.round(video.currentTime),
      visible: true,
    };
  };

  const handleClick: React.MouseEventHandler<HTMLVideoElement> = (event) => {
    trackVideoEvent("video_click", getVideoMetrics());
    onClick?.(event);
  };

  const handlePlay: React.ReactEventHandler<HTMLVideoElement> = (event) => {
    trackVideoEvent("video_play", getVideoMetrics());
    onPlay?.(event);
  };

  const handlePause: React.ReactEventHandler<HTMLVideoElement> = (event) => {
    const video = videoRef.current;

    if (video && !video.ended) {
      trackVideoEvent("video_pause", getVideoMetrics());
    }

    onPause?.(event);
  };

  const handleTimeUpdate: React.ReactEventHandler<HTMLVideoElement> = (
    event,
  ) => {
    const video = videoRef.current;
    if (!video || !video.duration || !Number.isFinite(video.duration)) {
      onTimeUpdate?.(event);
      return;
    }

    const percent = Math.floor((video.currentTime / video.duration) * 100);
    const milestones = [25, 50, 75];

    milestones.forEach((milestone) => {
      if (percent >= milestone && !trackedMilestones.current.has(milestone)) {
        trackedMilestones.current.add(milestone);

        trackVideoEvent("video_progress", {
          ...getVideoMetrics(),
          video_percent: milestone,
        });
      }
    });

    onTimeUpdate?.(event);
  };

  const handleEnded: React.ReactEventHandler<HTMLVideoElement> = (event) => {
    trackVideoEvent("video_complete", {
      ...getVideoMetrics(),
      video_percent: 100,
    });

    onEnded?.(event);
  };

  const handleVolumeChange: React.ReactEventHandler<HTMLVideoElement> = (
    event,
  ) => {
    const video = videoRef.current;
    if (video && wasMutedRef.current && !video.muted) {
      trackVideoEvent("video_unmute", getVideoMetrics());
    }
    if (video) wasMutedRef.current = video.muted;

    onVolumeChange?.(event);
  };

  return (
    <video
      ref={videoRef}
      src={finalSrc}
      poster={poster}
      onClick={handleClick}
      onPlay={handlePlay}
      onPause={handlePause}
      onTimeUpdate={handleTimeUpdate}
      onEnded={handleEnded}
      onVolumeChange={handleVolumeChange}
      {...props}
    />
  );
};
