import type { Metadata } from "next";
import Desktop from "@/components/os/desktop";
import RouteContent from "@/components/seo/route-content";
import { FIRST_EXPERIENCE_NOTE_ID } from "@/components/os/notes-data";

export const metadata: Metadata = {
  title: "Experience · Samantha Conus",
  alternates: { canonical: "/experience" },
};

// Opens the desktop with this window in front.
export default function Page() {
  return (
    <>
      <Desktop open={{ kind: "notes", noteId: FIRST_EXPERIENCE_NOTE_ID }} />
      <RouteContent />
    </>
  );
}
