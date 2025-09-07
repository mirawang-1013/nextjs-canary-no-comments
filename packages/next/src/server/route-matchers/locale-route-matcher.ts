import type { LocaleAnalysisResult } from '../lib/i18n-provider'
import type { LocaleRouteDefinition } from '../route-definitions/locale-route-definition'
import type { LocaleRouteMatch } from '../route-matches/locale-route-match'
import { RouteMatcher } from './route-matcher'

export type LocaleMatcherMatchOptions = {
  
  i18n?: LocaleAnalysisResult
}

export class LocaleRouteMatcher<
  D extends LocaleRouteDefinition = LocaleRouteDefinition,
> extends RouteMatcher<D> {
  
  public get identity(): string {
    return `${this.definition.pathname}?__nextLocale=${this.definition.i18n?.locale}`
  }

  
  public match(
    pathname: string,
    options?: LocaleMatcherMatchOptions
  ): LocaleRouteMatch<D> | null {
    
    
    const result = this.test(pathname, options)
    if (!result) return null

    return {
      definition: this.definition,
      params: result.params,
      detectedLocale:
        
        
        options?.i18n?.detectedLocale ?? this.definition.i18n?.locale,
    }
  }

  
  public test(pathname: string, options?: LocaleMatcherMatchOptions) {
    
    
    if (this.definition.i18n && options?.i18n) {
      
      
      if (
        this.definition.i18n.locale &&
        options.i18n.detectedLocale &&
        this.definition.i18n.locale !== options.i18n.detectedLocale
      ) {
        return null
      }

      
      
      return super.test(options.i18n.pathname)
    }

    
    
    return super.test(pathname)
  }
}
