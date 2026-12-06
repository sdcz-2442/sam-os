import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Desktop from "@/components/os/desktop";
import RouteContent from "@/components/seo/route-content";
import { profile, projects } from "@/content";

// One static page per project; it opens the project window on the desktop.
export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((entry) => entry.slug === slug);
  if (!project) return {};
  return {
    title: `${project.title.en} · ${profile.fullName}`,
    description: project.summary.en,
    alternates: { canonical: `/portfolio/${slug}` },
  };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!projects.some((project) => project.slug === slug)) notFound();
  return (
    <>
      <Desktop open={{ kind: "project", slug }} />
      <RouteContent />
    </>
  );
}
