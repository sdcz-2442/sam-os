"use client";

import { useEffect } from "react";

// On screens narrower than A4 (the CV window, phones), scale the sheet down to fit.
export default function CvFit() {
  useEffect(() => {
    const sheet = document.querySelector<HTMLElement>(".cv-sheet");
    if (!sheet) return;
    const fit = () => {
      const scale = Math.min(1, (window.innerWidth - 16) / sheet.offsetWidth);
      sheet.style.transform = scale < 1 ? `scale(${scale})` : "";
      sheet.style.marginBottom = scale < 1 ? `${-(1 - scale) * sheet.offsetHeight}px` : "";
    };
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, []);
  return null;
}
