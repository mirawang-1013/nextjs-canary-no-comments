import type { FileReader } from './file-reader'
import type { RecursiveReadDirOptions } from '../../../../../lib/recursive-readdir'
import { recursiveReadDir } from '../../../../../lib/recursive-readdir'

export type DefaultFileReaderOptions = Pick<
  RecursiveReadDirOptions,
  'pathnameFilter' | 'ignorePartFilter'
>


export class DefaultFileReader implements FileReader {
  
  private readonly options: Readonly<DefaultFileReaderOptions>

  
  constructor(options: Readonly<DefaultFileReaderOptions>) {
    this.options = options
  }

  
  public async read(dir: string): Promise<ReadonlyArray<string>> {
    return recursiveReadDir(dir, {
      pathnameFilter: this.options.pathnameFilter,
      ignorePartFilter: this.options.ignorePartFilter,

      
      
      sortPathnames: false,

      
      
      relativePathnames: false,
    })
  }
}
