"use client";

import { useLayoutEffect, useRef } from "react";
import type { OverlayBlock } from "@/content";
import type { Language } from "@/lib/i18n";

// Largest font size (px) at which an element's text fits its box.
const fittingSize = (element: HTMLElement) => {
  let low = 4;
  let high = 40;
  while (high - low > 0.25) {
    const size = (low + high) / 2;
    element.style.fontSize = `${size}px`;
    if (element.scrollHeight <= element.clientHeight + 1 && element.scrollWidth <= element.clientWidth + 1) low = size;
    else high = size;
  }
  return low;
};

// Each box grows a little so the English text underneath does not peek out.
const BLEED = 0.004;

const Block = ({ block, language }: { block: OverlayBlock; language: Language }) => {
  const text = block.text[language] ?? "";
  const [left, top, width, height] = block.box;
  const lines = text.split("\n");
  const isList = lines.every((line) => line.startsWith("- "));
  return (
    <div
      className="lens-block"
      style={{
        left: `${(left - BLEED) * 100}%`,
        top: `${(top - BLEED) * 100}%`,
        width: `${(width + 2 * BLEED) * 100}%`,
        height: `${(height + 2 * BLEED) * 100}%`,
        textAlign: block.align ?? "left",
      }}
    >
      {isList ? (
        <ul>
          {lines.map((line) => (
            <li key={line}>{line.slice(2)}</li>
          ))}
        </ul>
      ) : (
        lines.map((line) => <p key={line}>{line}</p>)
      )}
    </div>
  );
};

// The translation laid over the original page, Google Lens style: each block
// covers the English paragraph it translates, all in one font size, like a
// printed page. The badge makes clear the translation is ours.
export default function LensOverlay({
  blocks,
  language,
  badge,
}: {
  blocks: OverlayBlock[];
  language: Language;
  badge: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const overlay = ref.current;
    if (!overlay) return;
    const fitAll = () => {
      const elements = Array.from(overlay.querySelectorAll<HTMLElement>(".lens-block"));
      const size = Math.min(...elements.map(fittingSize));
      for (const element of elements) element.style.fontSize = `${size}px`;
    };
    fitAll();
    const observer = new ResizeObserver(fitAll);
    observer.observe(overlay);
    return () => observer.disconnect();
  }, [blocks, language]);

  return (
    <div ref={ref} className="lens-overlay" lang={language}>
      {blocks.map((block, index) => (
        <Block key={index} block={block} language={language} />
      ))}
      <span className="lens-badge">{badge}</span>
    </div>
  );
}
