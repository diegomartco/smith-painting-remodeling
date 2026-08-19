// Prefixes a public/ asset path with Vite's configured base
// (needed because GitHub Pages serves this site from a subpath,
// e.g. /smith-painting-remodeling/, not from the domain root).
export function asset(path: string): string {
  const base = import.meta.env.BASE_URL
  return base + path.replace(/^\//, '')
}
