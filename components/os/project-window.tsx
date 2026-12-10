"use client";

import parse from "html-react-parser";
import { marked } from "marked";
import { CustomImage } from "@/components/hoc/CustomImage";
import { CustomVideo } from "@/components/hoc/CustomVideo";
import { projectCover, type Project } from "@/content";
import { HTML_LANG, tr, type Language } from "@/lib/i18n";
import { formatProjectDate, projectTypeLabel, useOsLanguage } from "./os-i18n";

const LABELS: Record<Language, Record<"type" | "released" | "stack" | "visit" | "code" | "gallery", string>> = {
  en: { type: "Type", released: "Date", stack: "Stack", visit: "Visit site", code: "Source code", gallery: "Gallery" },
  de: { type: "Typ", released: "Datum", stack: "Stack", visit: "Website öffnen", code: "Quellcode", gallery: "Galerie" },
  es: { type: "Tipo", released: "Fecha", stack: "Stack", visit: "Visitar web", code: "Código fuente", gallery: "Galería" },
  ca: { type: "Tipus", released: "Data", stack: "Stack", visit: "Visitar el web", code: "Codi font", gallery: "Galeria" },
  it: { type: "Tipo", released: "Data", stack: "Stack", visit: "Visita il sito", code: "Codice sorgente", gallery: "Galleria" },
};

// Project bodies are Markdown in content/projects.
const renderMarkdown = (markdown: string) => parse(marked.parse(markdown, { async: false }));

// Project document shown in a Finder window (desktop) or a full screen card (iOS).
export default function ProjectDocument({ project }: { project: Project }) {
  const language = useOsLanguage();
  const labels = LABELS[language];
  const [, ...gallery] = project.images;
  const cover = projectCover(project);
  const title = tr(project.title, language);

  return (
    <article className="project-doc" lang={HTML_LANG[language]}>
      <div className="project-doc-media">
        {project.video ? (
          <CustomVideo
            src={project.video}
            poster={project.images[1] ?? cover}
            controls
            autoPlay
            playsInline
            muted
            loop
            className="project-doc-video"
            title={title}
          />
        ) : cover ? (
          <CustomImage src={cover} alt="" className="project-doc-cover" />
        ) : null}
      </div>

      <header className="project-doc-header">
        <p className="project-doc-kicker">
          <span>{labels.type}: {projectTypeLabel(project.type, language)}</span>
          <span aria-hidden="true">·</span>
          <span>{labels.released}: {formatProjectDate(project.date, language)}</span>
        </p>
        <h2>{title}</h2>
        <p className="project-doc-lede">{tr(project.summary, language)}</p>
        {(project.links?.live || project.links?.code) && (
          <div className="project-doc-links">
            {project.links.live && (
              <a href={project.links.live} target="_blank" rel="noopener noreferrer">
                {labels.visit} ↗
              </a>
            )}
            {project.links.code && (
              <a href={project.links.code} target="_blank" rel="noopener noreferrer">
                {labels.code} ↗
              </a>
            )}
          </div>
        )}
      </header>

      <section className="project-doc-tags" aria-label={labels.stack}>
        {project.tags.map((tag) => (
          <span key={tag}>{tag}</span>
        ))}
      </section>

      <div className="project-doc-body">{renderMarkdown(tr(project.body, language))}</div>

      {gallery.length > 0 && (
        <section className="project-doc-gallery" aria-label={labels.gallery}>
          {gallery.map((image) => (
            <CustomImage key={image} src={image} alt="" loading="lazy" />
          ))}
        </section>
      )}
    </article>
  );
}
