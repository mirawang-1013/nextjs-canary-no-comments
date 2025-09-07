
export type RelativeURL = {
  
  url: string

  
  isRelative: boolean
}

export function parseRelativeURL(
  url: string | URL,
  base: string | URL
): RelativeURL {
  const baseURL = typeof base === 'string' ? new URL(base) : base
  const relative = new URL(url, base)

  
  const isRelative = relative.origin === baseURL.origin

  return {
    url: isRelative
      ? relative.toString().slice(baseURL.origin.length)
      : relative.toString(),
    isRelative,
  }
}


export function getRelativeURL(url: string | URL, base: string | URL): string {
  const relative = parseRelativeURL(url, base)
  return relative.url
}
