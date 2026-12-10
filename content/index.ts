export * from "./types";
export { cvData, cvFor, fromCv, stripBold, type CvData, type CvJob } from "./cv";
export { profile } from "./profile";
export { professional, personal, whyProduct } from "./about";
export { experiences } from "./experience";
export { education } from "./education";
export { documents } from "./documents";
export { hobbies } from "./hobbies";
export { projects, projectCover } from "./projects";
export { technologies, spokenLanguages, codingSince } from "./skills";
export { lighthouse } from "./metrics";
export { boardCards, type BoardCard } from "./freeform";
export { photos, type Photo, type Album } from "./photos";
export { places, type Place } from "./places";
export { privacySections, privacyTitle, privacyUpdated, type PrivacySection } from "./privacy";
export { claudeSuggestions, type ClaudeSuggestion } from "./claude";
export { intro, INTRO_TIMES, introTimeAt, introVideoSrc, introPosterSrc, type IntroTime, type IntroStep } from "./intro";
export {
  focusProfiles,
  FOCUS_ROUTES,
  isFocus,
  orderForFocus,
  skillsForFocus,
  type Focus,
  type FocusProfile,
} from "./focus";
