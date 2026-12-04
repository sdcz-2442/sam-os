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
];

export default config;
