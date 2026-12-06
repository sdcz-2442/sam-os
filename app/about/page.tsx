import type { Metadata } from "next";
import Desktop from "@/components/os/desktop";

export const metadata: Metadata = {
  title: "About · Samantha Conus",
  alternates: { canonical: "/about" },
};

// Opens the desktop with this window in front.
export default function Page() {
  return <Desktop open={{ kind: "notes", noteId: "professional" }} />;
}
