import { PHASE_DEVELOPMENT_SERVER } from "next/constants.js";
import { copyBuiltCvPdfs } from "./scripts/dev-cv-pdfs.mjs";

/** @type {import('next').NextConfig} */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || undefined;

const nextConfig = {
  // Static HTML only: the site is served by GitHub Pages, there is no server.
  output: "export",
  // Set by the deploy workflow when the site lives under a subpath.
  basePath,
  trailingSlash: false,
  images: { unoptimized: true },
};

export default function config(phase) {
  if (phase === PHASE_DEVELOPMENT_SERVER) copyBuiltCvPdfs();
  return nextConfig;
}
