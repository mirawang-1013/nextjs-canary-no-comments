import { isAbsoluteUrl, getLocationOrigin } from '../../utils'
import { hasBasePath } from '../../../../client/has-base-path'


export function isLocalURL(url: string): boolean {
  
  if (!isAbsoluteUrl(url)) return true
  try {
    
    const locationOrigin = getLocationOrigin()
    const resolved = new URL(url, locationOrigin)
    return resolved.origin === locationOrigin && hasBasePath(resolved.pathname)
  } catch (_) {
    return false
  }
}
