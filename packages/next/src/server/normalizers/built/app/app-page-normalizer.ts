import { PAGE_TYPES } from '../../../../lib/page-types'
import { AbsoluteFilenameNormalizer } from '../../absolute-filename-normalizer'
import { Normalizers } from '../../normalizers'


class DevAppPageNormalizerInternal extends AbsoluteFilenameNormalizer {
  constructor(appDir: string, extensions: ReadonlyArray<string>) {
    super(appDir, extensions, PAGE_TYPES.APP)
  }
}

export class DevAppPageNormalizer extends Normalizers {
  constructor(
    appDir: string,
    extensions: ReadonlyArray<string>,
    _isTurbopack: boolean
  ) {
    const normalizer = new DevAppPageNormalizerInternal(appDir, extensions)
    super(
      
      
      
      
      
      
      
      
      
      [normalizer]
    )
  }
}
