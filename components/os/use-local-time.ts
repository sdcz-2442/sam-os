"use client";

import { useSyncExternalStore } from "react";

// Ticks once a minute, on the minute.
const subscribeMinute = (onChange: () => void) => {
  let interval: number | undefined;
  const timeout = window.setTimeout(() => {
    onChange();
    interval = window.setInterval(onChange, 60_000);
  }, 60_000 - (Date.now() % 60_000));
  return () => {
    window.clearTimeout(timeout);
    window.clearInterval(interval);
  };
};

const formatters = new Map<string, Intl.DateTimeFormat>();
const formatterFor = (timeZone: string) => {
  let formatter = formatters.get(timeZone);
  if (!formatter) {
    formatter = new Intl.DateTimeFormat("de-CH", { timeZone, hour: "2-digit", minute: "2-digit" });
    formatters.set(timeZone, formatter);
  }
  return formatter;
};

// "14:05" in the given time zone; empty in the static HTML, filled after hydration.
export const useLocalTime = (timeZone: string | undefined) =>
  useSyncExternalStore(
    subscribeMinute,
    () => (timeZone ? formatterFor(timeZone).format(new Date()) : ""),
    () => "",
  );
