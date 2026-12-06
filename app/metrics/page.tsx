import type { Metadata } from "next";
import Desktop from "@/components/os/desktop";
import RouteContent from "@/components/seo/route-content";

export const metadata: Metadata = {
  title: "Lighthouse · Samantha Conus",
  alternates: { canonical: "/metrics" },
};

// Opens the desktop with this window in front.
export default function Page() {
  return (
    <>
      <Desktop open={{ kind: "app", app: "activity-monitor" }} />
      <RouteContent />
    </>
  );
}
