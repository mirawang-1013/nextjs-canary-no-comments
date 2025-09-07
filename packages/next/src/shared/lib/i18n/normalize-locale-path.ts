export interface PathLocale {
  detectedLocale?: string
  pathname: string
}


const cache = new WeakMap<readonly string[], readonly string[]>()


export function normalizeLocalePath(
  pathname: string,
  locales?: readonly string[]
): PathLocale {
  
  if (!locales) return { pathname }

  
  let lowercasedLocales = cache.get(locales)
  if (!lowercasedLocales) {
    lowercasedLocales = locales.map((locale) => locale.toLowerCase())
    cache.set(locales, lowercasedLocales)
  }

  let detectedLocale: string | undefined

  
  
  const segments = pathname.split('/', 2)

  
  
  if (!segments[1]) return { pathname }

  
  const segment = segments[1].toLowerCase()

  
  
  const index = lowercasedLocales.indexOf(segment)
  if (index < 0) return { pathname }

  
  detectedLocale = locales[index]

  
  pathname = pathname.slice(detectedLocale.length + 1) || '/'

  return { pathname, detectedLocale }
}
