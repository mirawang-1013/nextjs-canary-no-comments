
import type { IncomingMessage } from 'http'
import type { ParsedUrlQuery } from 'querystring'
import type { UrlWithParsedQuery } from 'url'
import type { BaseNextRequest } from './base-http'
import type { CloneableBody } from './body-streams'
import type { RouteMatch } from './route-matches/route-match'
import type { NEXT_RSC_UNION_QUERY } from '../client/components/app-router-headers'
import type {
  ResponseCacheEntry,
  ServerComponentsHmrCache,
} from './response-cache'
import type { PagesDevOverlayBridgeType } from '../next-devtools/userspace/pages/pages-dev-overlay-setup'
import type { OpaqueFallbackRouteParams } from './request/fallback-params'
import type { IncrementalCache } from './lib/incremental-cache'


export const NEXT_REQUEST_META = Symbol.for('NextInternalRequestMeta')

export type NextIncomingMessage = (BaseNextRequest | IncomingMessage) & {
  [NEXT_REQUEST_META]?: RequestMeta
}

export interface RequestMeta {
  
  initQuery?: ParsedUrlQuery

  
  initURL?: string

  
  initProtocol?: string

  
  clonableBody?: CloneableBody

  
  isLocaleDomain?: boolean

  
  didStripLocale?: boolean

  
  rewroteURL?: string

  
  middlewareCookie?: string[]

  
  match?: RouteMatch

  
  incrementalCache?: IncrementalCache

  
  serverComponentsHmrCache?: ServerComponentsHmrCache

  
  segmentPrefetchRSCRequest?: string

  
  isPrefetchRSCRequest?: true

  
  isRSCRequest?: true

  
  cacheBustingSearchParam?: string

  
  isNextDataReq?: true

  
  postponed?: string

  
  onCacheEntry?: (
    cacheEntry: ResponseCacheEntry,
    requestMeta: {
      url: string | undefined
    }
  ) => Promise<boolean | void> | boolean | void

  
  onCacheEntryV2?: (
    cacheEntry: ResponseCacheEntry,
    requestMeta: {
      url: string | undefined
    }
  ) => Promise<boolean | void> | boolean | void

  
  notFoundRevalidate?: number | false

  
  developmentNotFoundSourcePage?: string

  
  invokePath?: string

  
  invokeOutput?: string

  
  invokeStatus?: number

  
  invokeError?: Error

  
  invokeQuery?: Record<string, undefined | string | string[]>

  
  middlewareInvoke?: boolean

  
  renderFallbackShell?: boolean

  
  customErrorRender?: true

  
  bubbleNoFallback?: true

  
  localeInferredFromDefault?: true

  
  locale?: string

  
  defaultLocale?: string

  
  relativeProjectDir?: string

  
  distDir?: string

  
  query?: ParsedUrlQuery

  
  params?: ParsedUrlQuery

  
  ampValidator?: (html: string, pathname: string) => Promise<void>

  
  PagesErrorDebug?: PagesDevOverlayBridgeType

  
  minimalMode?: boolean

  
  devValidatingFallbackParams?: OpaqueFallbackRouteParams
}


export function getRequestMeta(
  req: NextIncomingMessage,
  key?: undefined
): RequestMeta
export function getRequestMeta<K extends keyof RequestMeta>(
  req: NextIncomingMessage,
  key: K
): RequestMeta[K]
export function getRequestMeta<K extends keyof RequestMeta>(
  req: NextIncomingMessage,
  key?: K
): RequestMeta | RequestMeta[K] {
  const meta = req[NEXT_REQUEST_META] || {}
  return typeof key === 'string' ? meta[key] : meta
}


export function setRequestMeta(req: NextIncomingMessage, meta: RequestMeta) {
  req[NEXT_REQUEST_META] = meta
  return meta
}


export function addRequestMeta<K extends keyof RequestMeta>(
  request: NextIncomingMessage,
  key: K,
  value: RequestMeta[K]
) {
  const meta = getRequestMeta(request)
  meta[key] = value
  return setRequestMeta(request, meta)
}


export function removeRequestMeta<K extends keyof RequestMeta>(
  request: NextIncomingMessage,
  key: K
) {
  const meta = getRequestMeta(request)
  delete meta[key]
  return setRequestMeta(request, meta)
}

type NextQueryMetadata = {
  
  [NEXT_RSC_UNION_QUERY]?: string
}

export type NextParsedUrlQuery = ParsedUrlQuery &
  NextQueryMetadata & {
    amp?: '1'
  }

export interface NextUrlWithParsedQuery extends UrlWithParsedQuery {
  query: NextParsedUrlQuery
}
