import { asset } from "@/lib/asset";
import type { Project } from "../types";
import { samos } from "./samos";

// Display order. Drafts are hidden everywhere.
const all: Project[] = [samos];

// Image and video paths get the base path here, so project files never need it.
export const projects: Project[] = all
  .filter((project) => !project.draft)
  .map((project) => ({
    ...project,
    images: project.images.map(asset),
    video: project.video && asset(project.video),
  }));

// Cover image of a project: its first image, or the generic seal cover.
export const PROJECT_FALLBACK_COVER = asset("/os/project-cover.svg");
export const projectCover = (project: Project) => project.images[0] ?? PROJECT_FALLBACK_COVER;
