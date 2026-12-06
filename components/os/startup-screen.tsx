"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { profile } from "@/content";
import { asset } from "@/lib/asset";
import { DEFAULT_WALLPAPER_SRC } from "./settings-app";

// Set once the boot animation has played; later loads in the same tab session skip it.
const BOOTED_KEY = "samos-booted";

const subscribeNever = () => () => {};
const readBooted = () => {
  try {
    return sessionStorage.getItem(BOOTED_KEY) === "1";
  } catch {
    // Storage can be blocked; booting again is harmless.
    return false;
  }
};

// This component stays mounted around the desktop. App launches never restart it.
export default function StartupScreen({
  ready,
  children,
}: {
  ready: boolean;
  children: ReactNode;
}) {
  const contentRef = useRef<HTMLDivElement>(null);
  const [assetsReady, setAssetsReady] = useState(false);
  const [progress, setProgress] = useState(0);
  const [expired, setExpired] = useState(false);
  const [finished, setFinished] = useState(false);
  const [bootFinished, setDismissed] = useState(false);
  // Static HTML always ships the boot screen; repeat visits drop it during hydration.
  const bootedEarlier = useSyncExternalStore(subscribeNever, readBooted, () => false);
  const dismissed = bootFinished || bootedEarlier;

  useEffect(() => {
    if (!dismissed) return;
    try {
      sessionStorage.setItem(BOOTED_KEY, "1");
    } catch {
      // Ignore: see above.
    }
  }, [dismissed]);

  useEffect(() => {
    let cancelled = false;
    let frame = 0;
    const cleanups: Array<() => void> = [];
    // A failed or stalled third-party asset must not trap visitors at startup.
    const deadline = window.setTimeout(() => setExpired(true), 8_000);

    const waitForImage = (image: HTMLImageElement) =>
      new Promise<void>((resolve) => {
        const settle = () => {
          image.removeEventListener("load", settle);
          image.removeEventListener("error", settle);
          resolve();
        };
        if (image.complete) resolve();
        else {
          image.addEventListener("load", settle, { once: true });
          image.addEventListener("error", settle, { once: true });
          cleanups.push(settle);
        }
      }).then(() => image.decode().catch(() => undefined));

    // Let the desktop finish its initial layout before collecting visible assets.
    frame = requestAnimationFrame(() => {
      frame = requestAnimationFrame(() => {
        const images = Array.from(contentRef.current?.querySelectorAll("img") ?? [])
          .filter((image) => {
            const rect = image.getBoundingClientRect();
            return rect.width > 0 && rect.height > 0 && rect.bottom > 0 &&
              rect.right > 0 && rect.top < innerHeight && rect.left < innerWidth;
          });
        const wallpaper = new Image();
        wallpaper.src = asset(DEFAULT_WALLPAPER_SRC);
        const assets = [document.fonts.ready, ...images.map(waitForImage), waitForImage(wallpaper)];
        let settled = 0;
        void Promise.allSettled(assets.map((asset) => Promise.resolve(asset).finally(() => {
          settled += 1;
          if (!cancelled) setProgress(Math.round((settled / assets.length) * 90));
        }))).then(() => {
          if (!cancelled) setAssetsReady(true);
        });
      });
    });

    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      clearTimeout(deadline);
      cleanups.forEach((cleanup) => cleanup());
    };
  }, []);

  const canFinish = (ready && assetsReady) || expired;
  useEffect(() => {
    if (!canFinish) return;
    // Finish the bar, then fade the screen away. This latch never resets.
    const finish = window.setTimeout(() => setFinished(true), 240);
    const dismiss = window.setTimeout(() => setDismissed(true), 520);
    return () => {
      clearTimeout(finish);
      clearTimeout(dismiss);
    };
  }, [canFinish]);

  return (
    <>
      {!dismissed && (
        <div className="startup-screen" data-finished={finished} role="status" aria-label="Loading desktop">
          <img className="startup-logo" src={asset("/os/seal/seal-boot.svg")} alt="" />
          <p className="startup-name">{profile.name}OS</p>
          <div className="startup-progress" aria-hidden="true">
            <div style={{ transform: `scaleX(${(canFinish ? 100 : progress) / 100})` }} />
          </div>
        </div>
      )}
      <div ref={contentRef} className="startup-content" inert={!dismissed} aria-hidden={!dismissed ? true : undefined}>
        {children}
      </div>
    </>
  );
}
