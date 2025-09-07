import { normalizePagePath } from '../../../../shared/lib/page-path/normalize-page-path'
import type { Normalizer } from '../../normalizer'
import { Normalizers } from '../../normalizers'
import { PrefixingNormalizer } from '../../prefixing-normalizer'
import { wrapNormalizerFn } from '../../wrap-normalizer-fn'

export class PagesBundlePathNormalizer extends Normalizers {
  constructor() {
    super([
      
      
      wrapNormalizerFn(normalizePagePath),
      
      new PrefixingNormalizer('pages'),
    ])
  }

  public normalize(page: string): string {
    return super.normalize(page)
  }
}

export class DevPagesBundlePathNormalizer extends Normalizers {
  constructor(pagesNormalizer: Normalizer) {
    super([
      
      pagesNormalizer,
      
      new PagesBundlePathNormalizer(),
    ])
  }

  public normalize(filename: string): string {
    return super.normalize(filename)
  }
}
