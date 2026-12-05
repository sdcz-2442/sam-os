"use client";

import { useEffect, useRef, useState } from "react";
import { documents, profile, type Document } from "@/content";
import { trackCvDownload, trackEvent } from "@/lib/analytics";
import { asset } from "@/lib/asset";
import { tr, type Language } from "@/lib/i18n";
import { useOsLanguage } from "./os-i18n";
import OnRequest from "./on-request";

export const CV_LABEL = "CV.pdf";
export const CV_DOWNLOAD_NAME = `CV ${profile.fullName}.pdf`;

// One CV per language when available, English otherwise; null while no CV is online.
export const cvPath = (language: Language) =>
  profile.cv ? asset(profile.cv[language] ?? profile.cv.en) : null;

export type PreviewDoc = { kind: "cv" } | { kind: "certificate"; id: string };

export const certificateDocs = documents.filter((doc) => doc.folder === "certificates");
export const referenceDocs = documents.filter((doc) => doc.folder === "references");

export const findCertificate = (id: string) => documents.find((doc) => doc.id === id);

export const certificateLabel = (doc: Document, language: Language) => `${tr(doc.title, language)}.pdf`;

type Labels = { download: string; loading: string; failed: string; page: string };

const LABELS: Record<Language, Labels> = {
  en: { download: "Download", loading: "Loading…", failed: "The preview could not load.", page: "Page" },
  de: { download: "Herunterladen", loading: "Wird geladen…", failed: "Die Vorschau konnte nicht geladen werden.", page: "Seite" },
  es: { download: "Descargar", loading: "Cargando…", failed: "No se ha podido cargar la vista previa.", page: "Página" },
  ca: { download: "Baixar", loading: "Carregant…", failed: "No s'ha pogut carregar la previsualització.", page: "Pàgina" },
  it: { download: "Scarica", loading: "Caricamento…", failed: "Impossibile caricare l'anteprima.", page: "Pagina" },
};

// Renders every page of a PDF to canvases with pdf.js, so documents look the same
// in every browser (iOS Safari only shows the first page of an embedded PDF).
function PdfPages({ src, labels, fallback }: { src: string; labels: Labels; fallback?: React.ReactNode }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "failed">("loading");

  useEffect(() => {
    let cancelled = false;
    const container = containerRef.current;
    if (!container) return;

    const render = async () => {
      const pdfjs = await import("pdfjs-dist");
      pdfjs.GlobalWorkerOptions.workerSrc = new URL(
        "pdfjs-dist/build/pdf.worker.min.mjs",
        import.meta.url,
      ).toString();
      const pdf = await pdfjs.getDocument(src).promise;
      const width = container.clientWidth || 800;
      const ratio = window.devicePixelRatio || 1;
      container.replaceChildren();
      for (let number = 1; number <= pdf.numPages; number += 1) {
        if (cancelled) return;
        const page = await pdf.getPage(number);
        const base = page.getViewport({ scale: 1 });
        const viewport = page.getViewport({ scale: (width / base.width) * ratio });
        const canvas = document.createElement("canvas");
        canvas.width = viewport.width;
        canvas.height = viewport.height;
        canvas.className = "preview-page";
        canvas.setAttribute("aria-label", `${labels.page} ${number}`);
        container.appendChild(canvas);
        const context = canvas.getContext("2d");
        if (!context) continue;
        await page.render({ canvasContext: context, viewport }).promise;
      }
      if (!cancelled) setStatus("ready");
    };

    render().catch(() => {
      if (!cancelled) setStatus("failed");
    });
    return () => {
      cancelled = true;
    };
  }, [src, labels.page]);

  return (
    <>
      {status === "failed" && fallback ? fallback : null}
      {status === "loading" || (status === "failed" && !fallback) ? (
        <p className="preview-status">{status === "failed" ? labels.failed : labels.loading}</p>
      ) : null}
      <div ref={containerRef} className="preview-pages" />
    </>
  );
}

export default function PreviewDocument({ doc }: { doc: PreviewDoc }) {
  const language = useOsLanguage();
  const labels = LABELS[language];

  if (doc.kind === "cv") {
    const src = cvPath(language);
    return (
      <div className="preview-doc">
        <div className="preview-toolbar">
          <span>{CV_LABEL}</span>
          {src ? (
            <a href={src} download={CV_DOWNLOAD_NAME} onClick={() => trackCvDownload(language)}>
              {labels.download}
            </a>
          ) : null}
        </div>
        <div className="preview-scroll">
          {src ? (
            <PdfPages key={src} src={src} labels={labels} fallback={<OnRequest what="cv" />} />
          ) : (
            <OnRequest what="cv" />
          )}
        </div>
      </div>
    );
  }

  const certificate = findCertificate(doc.id);
  if (!certificate) return null;
  const src = asset(certificate.file);
  return (
    <div className="preview-doc">
      <div className="preview-toolbar">
        <span>
          {certificate.issuer}
          {certificate.date ? ` · ${certificate.date}` : ""}
        </span>
        <a
          href={src}
          download
          onClick={() => trackEvent("document_download", { document: certificate.id })}
        >
          {labels.download}
        </a>
      </div>
      <div className="preview-scroll">
        <PdfPages key={src} src={src} labels={labels} />
      </div>
    </div>
  );
}
