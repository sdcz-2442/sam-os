import { profile } from "@/content";
import { useLanguageStore } from "@/stores/useLanguageStore";

// Cookieless analytics with Umami Cloud (see the privacy notice in content/privacy.ts).
// Nothing loads until profile.analytics.umamiWebsiteId is set, and never on
// localhost. Events sent before the script is ready wait in a queue.
//
// Two extras, both without ids or personal data:
// A. Per application links: ?ref=company-x tags the visit with that label.
// B. Returning visitors: the browser keeps a visit number, the day of the last
//    visit and the ref label, and sends them with each new visit.

type EventParams = Record<string, string | number | boolean | undefined>;
type EventData = Record<string, string | number | boolean>;

interface Umami {
  track: (name?: string, data?: EventData) => void;
  identify: (data: EventData) => void;
}

declare global {
  interface Window {
    umami?: Umami;
  }
}

const SCRIPT_URL = "https://cloud.umami.is/script.js";
const LOCAL_HOSTS = new Set(["localhost", "127.0.0.1", "[::1]"]);
const VISITS_KEY = "samos-visits";
// Set for the lifetime of the tab, so a reload is not a new visit.
const SESSION_KEY = "samos-visit-counted";
const DAY = 86_400_000;

const queue: Array<(umami: Umami) => void> = [];
let started = false;

const enabled = () =>
  typeof window !== "undefined" &&
  Boolean(profile.analytics.umamiWebsiteId) &&
  !LOCAL_HOSTS.has(window.location.hostname);

const withUmami = (action: (umami: Umami) => void) => {
  if (window.umami) action(window.umami);
  else queue.push(action);
};

const clean = (params?: EventParams): EventData | undefined => {
  if (!params) return undefined;
  const entries = Object.entries(params).filter((entry): entry is [string, string | number | boolean] => entry[1] !== undefined);
  return entries.length ? Object.fromEntries(entries) : undefined;
};

// A ref label we chose ourselves: lowercase letters, digits and dashes.
export const readRef = (value: string | null | undefined) => {
  const ref = value?.trim().toLowerCase();
  return ref && /^[a-z0-9][a-z0-9-]{0,39}$/.test(ref) ? ref : undefined;
};

interface StoredVisits {
  count: number;
  // Day of the last visit, YYYY-MM-DD.
  last: string;
  ref?: string;
}

const readStoredVisits = (): StoredVisits | null => {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(VISITS_KEY) ?? "null");
    if (!value || typeof value !== "object") return null;
    const { count, last, ref } = value as Record<string, unknown>;
    if (typeof count !== "number" || typeof last !== "string") return null;
    return { count, last, ref: readRef(typeof ref === "string" ? ref : undefined) };
  } catch {
    return null;
  }
};

// Counts this visit and returns what Umami gets: visit number, days since the
// last visit and the remembered ref. Returns isNew false on a reload.
const countVisit = (urlRef: string | undefined) => {
  const stored = readStoredVisits();
  let isNew = true;
  try {
    isNew = sessionStorage.getItem(SESSION_KEY) !== "1";
    sessionStorage.setItem(SESSION_KEY, "1");
  } catch {
    // Storage blocked: every page load counts as a visit.
  }
  const today = new Date().toISOString().slice(0, 10);
  const visit = (stored?.count ?? 0) + (isNew ? 1 : 0);
  const gapDays = stored && isNew ? Math.max(0, Math.round((Date.parse(today) - Date.parse(stored.last)) / DAY)) : undefined;
  const ref = urlRef ?? stored?.ref;
  try {
    localStorage.setItem(VISITS_KEY, JSON.stringify({ count: visit, last: today, ...(ref ? { ref } : {}) }));
  } catch {
    // Storage blocked: nothing is remembered.
  }
  return { isNew, data: { ref, visit, gap_days: gapDays } };
};

// Called once by <Analytics /> in the root layout.
export function startAnalytics() {
  if (started || !enabled()) return;
  started = true;

  const urlRef = readRef(new URLSearchParams(window.location.search).get("ref"));
  const { isNew, data } = profile.analytics.returningVisitors
    ? countVisit(urlRef)
    : { isNew: true, data: { ref: urlRef } };
  const visitData = clean(data);
  // Session properties in Umami, so every page view of this visit carries them.
  if (visitData) withUmami((umami) => umami.identify(visitData));
  if (isNew) trackEvent("visit", data);

  useLanguageStore.subscribe((state, previous) => {
    if (state.chosen && state.chosen !== previous.chosen) trackEvent("language_switch", { language: state.chosen });
  });

  const script = document.createElement("script");
  script.defer = true;
  script.src = SCRIPT_URL;
  script.dataset.websiteId = profile.analytics.umamiWebsiteId;
  script.addEventListener("load", () => {
    const umami = window.umami;
    if (!umami) return;
    for (const action of queue.splice(0)) action(umami);
  });
  document.head.append(script);
}

export function trackEvent(name: string, params?: EventParams) {
  if (!enabled()) return;
  const data = clean(params);
  withUmami((umami) => (data ? umami.track(name, data) : umami.track(name)));
}

export function trackProjectClick(projectSlug: string, projectType?: string) {
  trackEvent("project_click", { project: projectSlug, type: projectType });
}

export function trackExternalClick(label: string, from: string) {
  trackEvent("external_click", { label, from });
}

export function trackCvDownload(language?: string) {
  trackEvent("cv_download", { language });
}

export function trackVideoEvent(
  name:
    | "video_click"
    | "video_play"
    | "video_pause"
    | "video_progress"
    | "video_complete"
    | "video_unmute",
  params?: EventParams,
) {
  trackEvent(name, params);
}
