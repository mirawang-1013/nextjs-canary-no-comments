import type { RouteMatch } from './route-match'
import type { PagesAPIRouteDefinition } from '../route-definitions/pages-api-route-definition'

import { RouteKind } from '../route-kind'

export interface PagesAPIRouteMatch
  extends RouteMatch<PagesAPIRouteDefinition> {}


export function isPagesAPIRouteMatch(
  match: RouteMatch
): match is PagesAPIRouteMatch {
  return match.definition.kind === RouteKind.PAGES_API
}
