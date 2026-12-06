import type { Metadata } from "next";
import Desktop from "@/components/os/desktop";
import RouteContent from "@/components/seo/route-content";

export const metadata: Metadata = {
  title: "References · Samantha Conus",
  alternates: { canonical: "/references" },
};

// Opens the desktop with this window in front.
export default function Page() {
  return (
    <>
      <Desktop open={{ kind: "folder", folder: "references" }} />
      <RouteContent />
    </>
  );
}
