import type { PAGE_TYPES } from '../../lib/page-types'
import { absolutePathToPage } from '../../shared/lib/page-path/absolute-path-to-page'
import type { Normalizer } from './normalizer'


export class AbsoluteFilenameNormalizer implements Normalizer {
  
  constructor(
    private readonly dir: string,
    private readonly extensions: ReadonlyArray<string>,
    private readonly pagesType: PAGE_TYPES
  ) {}

  public normalize(filename: string): string {
    return absolutePathToPage(filename, {
      extensions: this.extensions,
      keepIndex: false,
      dir: this.dir,
      pagesType: this.pagesType,
    })
  }
}
