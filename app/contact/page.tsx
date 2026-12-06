import type { Metadata } from "next";
import Desktop from "@/components/os/desktop";
import RouteContent from "@/components/seo/route-content";

export const metadata: Metadata = {
  title: "Contact · Samantha Conus",
  alternates: { canonical: "/contact" },
};

// Opens the desktop with this window in front.
export default function Page() {
  return (
    <>
      <Desktop open={{ kind: "app", app: "mail" }} />
      <RouteContent />
    </>
  );
}
