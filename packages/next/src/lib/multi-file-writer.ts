import path from '../shared/lib/isomorphic/path'
import type { CacheFs } from '../shared/lib/utils'


type Task = [
  
  directory: string,

  
  mkdir: Promise<unknown>,

  
  writeFile: Promise<unknown>[],
]

export class MultiFileWriter {
  
  private readonly tasks: Task[] = []

  constructor(
    
    private readonly fs: Pick<CacheFs, 'mkdir' | 'writeFile'>
  ) {}

  
  private findOrCreateTask(directory: string): Task {
    
    for (const task of this.tasks) {
      if (task[0] === directory) {
        return task
      }
    }

    const promise = this.fs.mkdir(directory)

    
    
    promise.catch(() => {})

    
    const task: Task = [directory, promise, []]
    this.tasks.push(task)

    return task
  }

  
  public append(filePath: string, data: Buffer | string): void {
    
    const task = this.findOrCreateTask(path.dirname(filePath))

    const promise = task[1].then(() => this.fs.writeFile(filePath, data))

    
    
    promise.catch(() => {})

    
    task[2].push(promise)
  }

  
  public wait(): Promise<unknown> {
    return Promise.all(this.tasks.flatMap((task) => task[2]))
  }
}
