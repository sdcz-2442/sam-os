"use client";

import { useEffect } from "react";
import { startAnalytics } from "@/lib/analytics";

// Starts the cookieless analytics once per page load (lib/analytics.ts).
export default function Analytics() {
  useEffect(() => {
    startAnalytics();
  }, []);
  return null;
}
