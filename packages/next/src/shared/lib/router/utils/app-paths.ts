import { ensureLeadingSlash } from '../../page-path/ensure-leading-slash'
import { isGroupSegment } from '../../segment'


export function normalizeAppPath(route: string) {
  return ensureLeadingSlash(
    route.split('/').reduce((pathname, segment, index, segments) => {
      
      if (!segment) {
        return pathname
      }

      
      if (isGroupSegment(segment)) {
        return pathname
      }

      
      if (segment[0] === '@') {
        return pathname
      }

      
      if (
        (segment === 'page' || segment === 'route') &&
        index === segments.length - 1
      ) {
        return pathname
      }

      return `${pathname}/${segment}`
    }, '')
  )
}


export function normalizeRscURL(url: string) {
  return url.replace(
    /\.rsc($|\?)/,
    
    '$1'
  )
}
