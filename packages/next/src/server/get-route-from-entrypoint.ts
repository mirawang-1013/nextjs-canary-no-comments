import getAppRouteFromEntrypoint from './get-app-route-from-entrypoint'
import matchBundle from './match-bundle'


const SERVER_ROUTE_NAME_REGEX = /^pages[/\\](.*)$/


const BROWSER_ROUTE_NAME_REGEX = /^static[/\\]pages[/\\](.*)$/

export default function getRouteFromEntrypoint(
  entryFile: string,
  app?: boolean
): string | null {
  let pagePath = matchBundle(SERVER_ROUTE_NAME_REGEX, entryFile)

  if (pagePath) {
    return pagePath
  }

  if (app) {
    pagePath = getAppRouteFromEntrypoint(entryFile)
    if (pagePath) return pagePath
  }

  
  return matchBundle(BROWSER_ROUTE_NAME_REGEX, entryFile)
}
