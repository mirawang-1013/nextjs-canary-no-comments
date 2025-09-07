import { addBasePath } from './add-base-path'


export function assignLocation(location: string, url: URL): URL {
  if (location.startsWith('.')) {
    const urlBase = url.origin + url.pathname
    return new URL(
      
      
      
      (urlBase.endsWith('/') ? urlBase : urlBase + '/') + location
    )
  }

  return new URL(addBasePath(location), url.href)
}
