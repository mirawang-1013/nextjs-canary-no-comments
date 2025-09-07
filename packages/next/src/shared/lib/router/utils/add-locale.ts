import { addPathPrefix } from './add-path-prefix'
import { pathHasPrefix } from './path-has-prefix'


export function addLocale(
  path: string,
  locale?: string | false,
  defaultLocale?: string,
  ignorePrefix?: boolean
) {
  
  
  if (!locale || locale === defaultLocale) return path

  const lower = path.toLowerCase()

  
  
  if (!ignorePrefix) {
    if (pathHasPrefix(lower, '/api')) return path
    if (pathHasPrefix(lower, `/${locale.toLowerCase()}`)) return path
  }

  
  return addPathPrefix(path, `/${locale}`)
}
