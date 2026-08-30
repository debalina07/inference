// Prefix a public path with Vite's base URL so it resolves correctly whether
// the site is served from a domain root or a /repo/ subpath on GitHub Pages.
export function asset(path) {
  const base = import.meta.env.BASE_URL || '/'
  return `${base.replace(/\/$/, '')}/${String(path).replace(/^\//, '')}`
}
