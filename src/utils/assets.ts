/**
 * Resolves a public/ asset path against Vite's configured BASE_URL so assets
 * work identically at root (Docker / <user>.github.io) and on subpaths
 * (<user>.github.io/<repo>/).
 */
export function assetUrl(path: string): string {
  const base = import.meta.env.BASE_URL || '/';
  const clean = path.replace(/^\/+/, '');
  return `${base.endsWith('/') ? base : `${base}/`}${clean}`;
}
