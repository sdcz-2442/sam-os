import nextCoreWebVitals from "eslint-config-next/core-web-vitals";

const config = [
  { ignores: [".next/**", "out/**", "node_modules/**", "next-env.d.ts"] },
  ...nextCoreWebVitals,
  {
    rules: {
      // Static export: next/image cannot optimize, and assets go through asset().
      "@next/next/no-img-element": "off",
    },
  },
  {
    // Ported from asierbayonOS. These files read refs in render helpers and sync
    // state in effects on purpose (drag bookkeeping, media handshakes). The rules
    // are relaxed only here; new files keep them on.
    files: ["components/os/desktop.tsx", "components/os/youtube.tsx"],
    rules: {
      "react-hooks/refs": "off",
      "react-hooks/set-state-in-effect": "off",
    },
  },
];

export default config;
