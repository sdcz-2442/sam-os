import type { Metadata } from "next";
import { Carlito } from "next/font/google";
import { notFound } from "next/navigation";
import CvDocument from "@/components/cv/cv-document";
import CvFit from "@/components/cv/cv-fit";
import { FOCUS_ROUTES, isFocus, profile, type Focus } from "@/content";
import { isLanguage, LANGUAGES, type Language } from "@/lib/i18n";
import "@/components/cv/cv.css";

// Same metrics as Calibri, the font of Sam's CV master.
const carlito = Carlito({ weight: ["400", "700"], style: ["normal", "italic"], subsets: ["latin"], variable: "--font-carlito" });

// One static CV page per language and focus: /cv/de, /cv/dev-de, /cv/tpo-de.
// The CV window shows it, and the build prints it to PDF (scripts/cv-pdf.mjs).
const parseVariant = (variant: string): { language: Language; focus: Focus } | null => {
  const [first, second] = variant.split("-");
  if (second === undefined) return isLanguage(first) ? { language: first, focus: "balanced" } : null;
  return isFocus(first) && isLanguage(second) ? { language: second, focus: first } : null;
};

export function generateStaticParams() {
  return [
    ...LANGUAGES.map((language) => ({ variant: language })),
    ...FOCUS_ROUTES.flatMap((focus) => LANGUAGES.map((language) => ({ variant: `${focus}-${language}` }))),
  ];
}

export const metadata: Metadata = {
  title: `CV ${profile.fullName}`,
  robots: { index: false },
};

export default async function CvPage({ params }: { params: Promise<{ variant: string }> }) {
  const { variant } = await params;
  const parsed = parseVariant(variant);
  if (!parsed) notFound();
  return (
    <div className={`cv-root ${carlito.variable}`}>
      <CvDocument language={parsed.language} focus={parsed.focus} />
      <CvFit />
    </div>
  );
}
