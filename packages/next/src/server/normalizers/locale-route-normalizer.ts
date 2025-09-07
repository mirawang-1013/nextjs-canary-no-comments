import type { I18NProvider } from '../lib/i18n-provider'
import type { Normalizer } from './normalizer'


export class LocaleRouteNormalizer implements Normalizer {
  constructor(private readonly provider: I18NProvider) {}

  
  public normalize(pathname: string): string {
    const match = this.provider.analyze(pathname)
    return match.pathname
  }
}
