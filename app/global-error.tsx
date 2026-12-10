"use client";

import { CrashScreen } from "@/components/os/blue-screen";
import { DEFAULT_LANGUAGE, HTML_LANG } from "@/lib/i18n";

// Errors in the root layout itself. This replaces the whole document, so it
// renders its own <html> and <body>; the blue screen brings its own styles.
export default function GlobalError({ error, retry }: { error: unknown; retry: () => void }) {
  return (
    <html lang={HTML_LANG[DEFAULT_LANGUAGE]}>
      <body style={{ margin: 0 }}>
        <title>SamOS</title>
        <CrashScreen error={error} retry={retry} />
      </body>
    </html>
  );
}
