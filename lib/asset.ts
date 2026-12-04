// Prefixes a public/ path with the base path, so the site also works under
// <user>.github.io/<repo>/. Absolute URLs pass through.
const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const asset = (path: string) =>
  /^(https?:|data:|blob:)/.test(path) ? path : `${BASE_PATH}${path.startsWith("/") ? path : `/${path}`}`;
