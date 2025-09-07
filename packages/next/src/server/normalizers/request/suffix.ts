import type { Normalizer } from '../normalizer'

export class SuffixPathnameNormalizer implements Normalizer {
  constructor(private readonly suffix: string) {}

  public match(pathname: string) {
    
    if (!pathname.endsWith(this.suffix)) return false

    return true
  }

  public normalize(pathname: string, matched?: boolean): string {
    
    if (!matched && !this.match(pathname)) return pathname

    return pathname.substring(0, pathname.length - this.suffix.length)
  }
}
