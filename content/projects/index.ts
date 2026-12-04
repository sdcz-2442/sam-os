import type { Project } from "../types";
import { samos } from "./samos";

// Display order. Drafts are hidden everywhere.
const all: Project[] = [samos];

export const projects: Project[] = all.filter((project) => !project.draft);

// Cover image of a project: its first image, or the generic seal cover.
export const PROJECT_FALLBACK_COVER = "/os/project-cover.svg";
export const projectCover = (project: Project) => project.images[0] ?? PROJECT_FALLBACK_COVER;
