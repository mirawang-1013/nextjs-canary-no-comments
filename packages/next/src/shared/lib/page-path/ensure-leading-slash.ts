
export function ensureLeadingSlash(path: string) {
  return path.startsWith('/') ? path : `/${path}`
}
