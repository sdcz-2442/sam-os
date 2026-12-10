import type { Metadata } from "next";
import { notFound } from "next/navigation";
import IntroStage from "@/components/intro/intro-stage";
import { profile } from "@/content";
import { isLanguage, LANGUAGES } from "@/lib/i18n";
import "@/components/intro/intro.css";

// The frames of Intro.mov, one page per language. scripts/intro-video.mjs
// records them; visitors get the video files, not this page.
export function generateStaticParams() {
  return LANGUAGES.map((language) => ({ language }));
}

export const metadata: Metadata = {
  title: `Intro · ${profile.fullName}`,
  robots: { index: false },
};

export default async function IntroPage({ params }: { params: Promise<{ language: string }> }) {
  const { language } = await params;
  if (!isLanguage(language)) notFound();
  return (
    <div className="intro-page">
      <IntroStage language={language} />
    </div>
  );
}
