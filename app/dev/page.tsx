import type { Metadata } from "next";
import Desktop from "@/components/os/desktop";
import RouteContent from "@/components/seo/route-content";
import { focusProfiles } from "@/content";

const focus = focusProfiles.dev;

export const metadata: Metadata = {
  title: focus.metaTitle,
  description: focus.metaDescription,
  openGraph: { title: focus.metaTitle, description: focus.metaDescription },
};

// The desktop with the dev focus: headline, skills, projects and CV follow it.
export default function FocusPage() {
  return (
    <>
      <Desktop focus="dev" />
      <RouteContent focus="dev" />
    </>
  );
}
