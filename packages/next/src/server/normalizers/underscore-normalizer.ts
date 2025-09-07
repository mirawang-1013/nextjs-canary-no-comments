import type { Normalizer } from './normalizer'


export class UnderscoreNormalizer implements Normalizer {
  public normalize(pathname: string): string {
    return pathname.replace(/%5F/g, '_')
  }
}
