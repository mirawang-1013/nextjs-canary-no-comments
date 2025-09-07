import type { RouteDefinition } from './route-definition'
import type { RouteKind } from '../route-kind'

export interface LocaleRouteDefinition<K extends RouteKind = RouteKind>
  extends RouteDefinition<K> {
  
  i18n?: {
    
    locale?: string
  }
}
