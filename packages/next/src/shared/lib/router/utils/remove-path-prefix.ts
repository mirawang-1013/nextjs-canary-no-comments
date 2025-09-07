import { pathHasPrefix } from './path-has-prefix'


export function removePathPrefix(path: string, prefix: string): string {
  
  
  
  
  
  
  
  
  
  
  
  
  if (!pathHasPrefix(path, prefix)) {
    return path
  }

  
  const withoutPrefix = path.slice(prefix.length)

  
  if (withoutPrefix.startsWith('/')) {
    return withoutPrefix
  }

  
  
  return `/${withoutPrefix}`
}
