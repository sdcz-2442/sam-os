"use client";

import { useEffect, useRef, useState } from "react";
import { documents, profile, type Document, type Focus } from "@/content";
import { useFocus } from "./focus";
import { trackCvDownload, trackEvent } from "@/lib/analytics";
import { asset } from "@/lib/asset";
import { tr, type Language } from "@/lib/i18n";
import { useOsLanguage } from "./os-i18n";
import LensOverlay from "./lens-overlay";

export const CV_LABEL = "CV.pdf";
export const cvDownloadName = (language: Language) => `CV ${profile.fullName} ${language.toUpperCase()}.pdf`;

// The CV is built from content/: /cv/<lang> shows it, and the build prints it to
// /sam/cv/cv-<lang>.pdf (scripts/cv-pdf.mjs).
// Variants: "de" (balanced), "dev-de", "tpo-de".
export const cvVariant = (language: Language, focus: Focus = "balanced") =>
  focus === "balanced" ? language : `${focus}-${language}`;
export const cvPath = (language: Language, focus?: Focus) => asset(`/sam/cv/cv-${cvVariant(language, focus)}.pdf`);
export const cvPagePath = (language: Language, focus?: Focus) => asset(`/cv/${cvVariant(language, focus)}`);

export type PreviewDoc = { kind: "cv" } | { kind: "certificate"; id: string };

export const certificateDocs = documents.filter((doc) => doc.folder === "certificates");
export const referenceDocs = documents.filter((doc) => doc.folder === "references");

export const findCertificate = (id: string) => documents.find((doc) => doc.id === id);

export const certificateLabel = (doc: Document, language: Language) => `${tr(doc.title, language)}.pdf`;

type Labels = {
  download: string;
  loading: string;
  failed: string;
  page: string;
  showTranslation: string;
  showOriginal: string;
  translated: string;
  originalIn: Record<Language, string>;
};

const LABELS: Record<Language, Labels> = {
  en: { download: "Download", loading: "Loading…", failed: "The preview could not load.", page: "Page", showTranslation: "Show translation", showOriginal: "Show original", translated: "Translated version",
    originalIn: { en: "Original text in English", de: "Original text in German", es: "Original text in Spanish", ca: "Original text in Catalan", it: "Original text in Italian" } },
  de: { download: "Herunterladen", loading: "Wird geladen…", failed: "Die Vorschau konnte nicht geladen werden.", page: "Seite", showTranslation: "Übersetzung zeigen", showOriginal: "Original zeigen", translated: "Übersetzte Fassung",
    originalIn: { en: "Originaltext auf Englisch", de: "Originaltext auf Deutsch", es: "Originaltext auf Spanisch", ca: "Originaltext auf Katalanisch", it: "Originaltext auf Italienisch" } },
  es: { download: "Descargar", loading: "Cargando…", failed: "No se ha podido cargar la vista previa.", page: "Página", showTranslation: "Ver traducción", showOriginal: "Ver original", translated: "Versión traducida",
    originalIn: { en: "Texto original en inglés", de: "Texto original en alemán", es: "Texto original en español", ca: "Texto original en catalán", it: "Texto original en italiano" } },
  ca: { download: "Baixar", loading: "Carregant…", failed: "No s'ha pogut carregar la previsualització.", page: "Pàgina", showTranslation: "Veure la traducció", showOriginal: "Veure l'original", translated: "Versió traduïda",
    originalIn: { en: "Text original en anglès", de: "Text original en alemany", es: "Text original en castellà", ca: "Text original en català", it: "Text original en italià" } },
  it: { download: "Scarica", loading: "Caricamento…", failed: "Impossibile caricare l'anteprima.", page: "Pagina", showTranslation: "Mostra traduzione", showOriginal: "Mostra originale", translated: "Versione tradotta",
    originalIn: { en: "Testo originale in inglese", de: "Testo originale in tedesco", es: "Testo originale in spagnolo", ca: "Testo originale in catalano", it: "Testo originale in italiano" } },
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
      // A cancelled run must not clear what a newer run already drew.
      if (cancelled) return;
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
  const focus = useFocus();
  const labels = LABELS[language];

  if (doc.kind === "cv") {
    return (
      <div className="preview-doc">
        <div className="preview-toolbar">
          <span>{CV_LABEL}</span>
          <a href={cvPath(language, focus)} download={cvDownloadName(language)} onClick={() => trackCvDownload(language)}>
            {labels.download}
          </a>
        </div>
        <iframe className="preview-frame" key={cvVariant(language, focus)} src={cvPagePath(language, focus)} title={CV_LABEL} />
      </div>
    );
  }

  const certificate = findCertificate(doc.id);
  if (!certificate) return null;
  return <DocumentView key={certificate.id} document={certificate} labels={labels} language={language} />;
}

// A reference letter or certificate: when the visitor's language differs from the
// original and a translation exists, the translation is shown first, with a badge
// naming the original language; the toolbar switches to the original.
function DocumentView({ document, labels, language }: { document: Document; labels: Labels; language: Language }) {
  const [showTranslation, setShowTranslation] = useState(true);
  const src = asset(document.file);
  const translation =
    document.language !== language && document.overlay?.some((block) => block.text[language]) ? document.overlay : undefined;
  const isTranslated = showTranslation && Boolean(translation);

  return (
    <div className="preview-doc">
      <div className="preview-toolbar">
        <span>
          {document.issuer}
          {document.date ? ` · ${document.date}` : ""}
        </span>
        <span className="preview-actions">
          {translation ? (
            <button type="button" onClick={() => setShowTranslation((current) => !current)}>
              {isTranslated ? labels.showOriginal : labels.showTranslation}
            </button>
          ) : null}
          <a href={src} download onClick={() => trackEvent("document_download", { document: document.id })}>
            {labels.download}
          </a>
        </span>
      </div>
      <div className="preview-scroll">
        <div className="lens-page">
          <PdfPages key={src} src={src} labels={labels} />
          {isTranslated && translation ? (
            <LensOverlay blocks={translation} language={language} badge={`${labels.translated} · ${labels.originalIn[document.language]}`} />
          ) : null}
        </div>
      </div>
    </div>
  );
}

