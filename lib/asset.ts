// Prefixes a public/ path with the base path, so the site also works under
// <user>.github.io/<repo>/. Absolute URLs pass through, and so do paths that
// already carry the base path: paths are wrapped where they are defined, and
// some also pass through CustomImage or another asset() call when rendered.
const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const asset = (path: string) => {
  if (/^(https?:|data:|blob:)/.test(path)) return path;
  if (BASE_PATH && (path === BASE_PATH || path.startsWith(`${BASE_PATH}/`))) return path;
  return `${BASE_PATH}${path.startsWith("/") ? path : `/${path}`}`;
};
