import { fromCv, stripBold } from "./cv";
import type { Experience } from "./types";

// Work experience for Notes, taken from the CV (content/cv), newest first.
export const experiences: Experience[] = fromCv((cv) => cv.jobs).en.map((job, index) => {
  const pick = <T>(read: (entry: (typeof job)) => T) => fromCv((cv) => read(cv.jobs[index]));
  return {
    id: job.id,
    company: pick((entry) => entry.org),
    period: pick((entry) => entry.period),
    role: pick((entry) => entry.title),
    description: pick((entry) => `${entry.org}, ${entry.place}`),
    achievements: pick((entry) => entry.bullets.map(stripBold)),
  };
});
