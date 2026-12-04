// Typed analytics helpers. Until an analytics provider is connected,
// events go nowhere; components already call them so nothing changes later.
type EventParams = Record<string, string | number | boolean | undefined>;

export function trackEvent(name: string, params?: EventParams) {
  void name;
  void params;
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
