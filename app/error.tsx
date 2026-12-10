"use client";

import BlueScreen from "@/components/os/blue-screen";

// Anything that throws while the desktop renders lands here instead of a blank page.
export default function Error({ error, retry }: { error: unknown; retry: () => void }) {
  return <BlueScreen error={error} retry={retry} />;
}
