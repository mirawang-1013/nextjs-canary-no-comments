import type { RouteMatch } from '../route-matches/route-match'
import type { RouteMatcherProvider } from '../route-matcher-providers/route-matcher-provider'
import type { LocaleAnalysisResult } from '../lib/i18n-provider'

export type MatchOptions = {
  skipDynamic?: boolean

  
  i18n?: LocaleAnalysisResult | undefined
}

export interface RouteMatcherManager {
  
  waitTillReady(): Promise<void>

  
  push(provider: RouteMatcherProvider): void

  
  reload(): Promise<void>

  
  test(pathname: string, options: MatchOptions): Promise<boolean>

  
  match(pathname: string, options: MatchOptions): Promise<RouteMatch | null>

  
  matchAll(
    pathname: string,
    options: MatchOptions
  ): AsyncGenerator<RouteMatch, null, undefined>
}
