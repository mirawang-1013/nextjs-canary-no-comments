import { isDynamicRoute } from '../router/utils'
import { normalizePathSep } from './normalize-path-sep'


export function denormalizePagePath(page: string) {
  let _page = normalizePathSep(page)
  return _page.startsWith('/index/') && !isDynamicRoute(_page)
    ? _page.slice(6)
    : _page !== '/index'
      ? _page
      : '/'
}
