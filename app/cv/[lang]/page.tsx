import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CvDocument from "@/components/cv/cv-document";
import CvFit from "@/components/cv/cv-fit";
import { profile } from "@/content";
import { isLanguage, LANGUAGES } from "@/lib/i18n";
import "@/components/cv/cv.css";

// One static CV page per language. The CV window shows it, and the build prints
// it to PDF (scripts/cv-pdf.mjs).
export function generateStaticParams() {
  return LANGUAGES.map((lang) => ({ lang }));
}

export const metadata: Metadata = {
  title: `CV ${profile.fullName}`,
  robots: { index: false },
};

export default async function CvPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLanguage(lang)) notFound();
  return (
    <div className="cv-root">
      <CvDocument language={lang} />
      <CvFit />
    </div>
  );
}
