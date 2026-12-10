import type { Metadata } from "next";
import { WindowNotFoundScreen } from "@/components/os/blue-screen";

// Target of the Window menu: the blue screen with a 404 stop code.
export const metadata: Metadata = {
  title: "404 · SamOS",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <WindowNotFoundScreen />;
}
