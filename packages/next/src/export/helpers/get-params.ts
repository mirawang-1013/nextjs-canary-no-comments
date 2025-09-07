import {
  type RouteMatchFn,
  getRouteMatcher,
} from '../../shared/lib/router/utils/route-matcher'
import { getRouteRegex } from '../../shared/lib/router/utils/route-regex'


let last: {
  page: string
  matcher: RouteMatchFn
} | null = null


export function getParams(page: string, pathname: string) {
  
  
  
  let matcher: RouteMatchFn
  if (last?.page === page) {
    matcher = last.matcher
  } else {
    matcher = getRouteMatcher(getRouteRegex(page))
  }

  const params = matcher(pathname)
  if (!params) {
    throw new Error(
      `The provided export path '${pathname}' doesn't match the '${page}' page.\nRead more: https://nextjs.org/docs/messages/export-path-mismatch`
    )
  }

  return params
}
