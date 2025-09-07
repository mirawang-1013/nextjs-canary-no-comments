import type { Params } from '../request/params'
import type { RouteDefinition } from '../route-definitions/route-definition'


export interface RouteMatch<D extends RouteDefinition = RouteDefinition> {
  readonly definition: D

  
  readonly params: Params | undefined
}
