import type { Normalizer } from '../normalizer'

export class PrefixPathnameNormalizer implements Normalizer {
  constructor(private readonly prefix: string) {
    if (prefix.endsWith('/')) {
      throw new Error(
        `PrefixPathnameNormalizer: prefix "${prefix}" should not end with a slash`
      )
    }
  }

  public match(pathname: string) {
    
    if (pathname !== this.prefix && !pathname.startsWith(this.prefix + '/')) {
      return false
    }

    return true
  }

  public normalize(pathname: string, matched?: boolean): string {
    
    if (!matched && !this.match(pathname)) return pathname

    if (pathname.length === this.prefix.length) {
      return '/'
    }

    return pathname.substring(this.prefix.length)
  }
}
