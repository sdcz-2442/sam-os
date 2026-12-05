"use client";

import { createContext, useContext, useEffect, useSyncExternalStore, type ReactNode } from "react";
import { isFocus, type Focus } from "@/content";

// The active focus (balanced, dev or tpo) for every window of the desktop.
const FocusContext = createContext<Focus>("balanced");

export const FocusProvider = ({ focus, children }: { focus: Focus; children: ReactNode }) => (
  <FocusContext.Provider value={focus}>{children}</FocusContext.Provider>
);

export const useFocus = () => useContext(FocusContext);

const STORAGE_KEY = "samos-focus";
const subscribeNever = () => () => {};
const readStored = (): Focus | null => {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    return isFocus(value) ? value : null;
  } catch {
    return null;
  }
};

// /dev and /tpo set the focus and remember it, so a visitor who comes back
// through the bare domain sees the same version. Without a route focus, the
// remembered one applies after hydration; the static HTML stays balanced.
export const useRememberedFocus = (routeFocus?: Focus): Focus => {
  const stored = useSyncExternalStore(subscribeNever, readStored, () => null);
  useEffect(() => {
    if (!routeFocus) return;
    try {
      localStorage.setItem(STORAGE_KEY, routeFocus);
    } catch {
      // Storage blocked: the route still shows the right focus.
    }
  }, [routeFocus]);
  return routeFocus ?? stored ?? "balanced";
};
