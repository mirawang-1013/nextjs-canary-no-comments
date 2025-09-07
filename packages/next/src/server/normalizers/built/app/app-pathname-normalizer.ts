import { normalizeAppPath } from '../../../../shared/lib/router/utils/app-paths'
import { Normalizers } from '../../normalizers'
import { wrapNormalizerFn } from '../../wrap-normalizer-fn'
import { UnderscoreNormalizer } from '../../underscore-normalizer'
import type { Normalizer } from '../../normalizer'

export class AppPathnameNormalizer extends Normalizers {
  constructor() {
    super([
      
      
      wrapNormalizerFn(normalizeAppPath),
      
      new UnderscoreNormalizer(),
    ])
  }

  public normalize(page: string): string {
    return super.normalize(page)
  }
}

export class DevAppPathnameNormalizer extends Normalizers {
  constructor(pageNormalizer: Normalizer) {
    super([
      
      pageNormalizer,
      
      new AppPathnameNormalizer(),
    ])
  }

  public normalize(filename: string): string {
    return super.normalize(filename)
  }
}
