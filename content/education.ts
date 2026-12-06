import { fromCv } from "./cv";
import type { Education } from "./types";

// Education for Notes, taken from the CV (content/cv), newest first.
export const education: Education[] = fromCv((cv) => cv.education).en.map((entry, index) => {
  const pick = <T>(read: (item: (typeof entry)) => T) => fromCv((cv) => read(cv.education[index]));
  return {
    id: `education-${index}`,
    school: entry.school,
    period: pick((item) => item.detail),
    degree: pick((item) => item.degree),
  };
});
