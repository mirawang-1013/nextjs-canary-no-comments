import type { FileReader } from './file-reader'

interface FileReaderBatch {
  completed: boolean
  directories: Array<string>
  callbacks: Array<{
    resolve: (value: ReadonlyArray<string>) => void
    reject: (err: any) => void
  }>
}


export class BatchedFileReader implements FileReader {
  private batch?: FileReaderBatch

  constructor(private readonly reader: FileReader) {}

  
  
  private schedulePromise?: Promise<void>
  private schedule(callback: Function) {
    if (!this.schedulePromise) {
      this.schedulePromise = Promise.resolve()
    }
    this.schedulePromise.then(() => {
      process.nextTick(callback)
    })
  }

  private getOrCreateBatch(): FileReaderBatch {
    
    if (this.batch && !this.batch.completed) {
      return this.batch
    }

    const batch: FileReaderBatch = {
      completed: false,
      directories: [],
      callbacks: [],
    }

    this.batch = batch

    this.schedule(async () => {
      batch.completed = true
      if (batch.directories.length === 0) return

      
      
      let values: ReadonlyArray<ReadonlyArray<string> | Error>
      try {
        values = await this.load(batch.directories)
      } catch (err) {
        
        for (const { reject } of batch.callbacks) {
          reject(err)
        }
        return
      }

      
      for (let i = 0; i < batch.callbacks.length; i++) {
        const value = values[i]
        if (value instanceof Error) {
          batch.callbacks[i].reject(value)
        } else {
          batch.callbacks[i].resolve(value)
        }
      }
    })

    return batch
  }

  private async load(
    directories: ReadonlyArray<string>
  ): Promise<ReadonlyArray<ReadonlyArray<string> | Error>> {
    
    
    const unique = [...new Set(directories)]

    const results = await Promise.all(
      unique.map(async (directory) => {
        let files: ReadonlyArray<string> | undefined
        let error: Error | undefined
        try {
          files = await this.reader.read(directory)
        } catch (err) {
          if (err instanceof Error) error = err
        }

        return { directory, files, error }
      })
    )

    return directories.map((directory) => {
      const found = results.find((result) => result.directory === directory)
      if (!found) return []

      if (found.files) return found.files
      if (found.error) return found.error

      return []
    })
  }

  public async read(dir: string): Promise<ReadonlyArray<string>> {
    
    const batch = this.getOrCreateBatch()

    
    batch.directories.push(dir)

    
    
    const promise = new Promise<ReadonlyArray<string>>((resolve, reject) => {
      batch.callbacks.push({ resolve, reject })
    })

    return promise
  }
}
