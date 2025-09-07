import { Normalizers } from '../../normalizers'
import type { Normalizer } from '../../normalizer'
import { PrefixingNormalizer } from '../../prefixing-normalizer'
import { normalizePagePath } from '../../../../shared/lib/page-path/normalize-page-path'
import { UnderscoreNormalizer } from '../../underscore-normalizer'

export class AppBundlePathNormalizer extends PrefixingNormalizer {
  constructor() {
    super('app')
  }

  public normalize(page: string): string {
    return super.normalize(normalizePagePath(page))
  }
}

export class DevAppBundlePathNormalizer extends Normalizers {
  constructor(pageNormalizer: Normalizer, isTurbopack: boolean) {
    const normalizers = [
      
      pageNormalizer,
      
      new AppBundlePathNormalizer(),
    ]

    
    if (isTurbopack) {
      normalizers.unshift(new UnderscoreNormalizer())
    }
    super(normalizers)
  }

  public normalize(filename: string): string {
    return super.normalize(filename)
  }
}
