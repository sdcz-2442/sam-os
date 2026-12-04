import type { Project } from "../types";
import { samos } from "./samos";

// Display order. Drafts are hidden everywhere.
const all: Project[] = [samos];

export const projects: Project[] = all.filter((project) => !project.draft);
