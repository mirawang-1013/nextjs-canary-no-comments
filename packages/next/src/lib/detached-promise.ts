
export class DetachedPromise<T = any> {
  public readonly resolve: (value: T | PromiseLike<T>) => void
  public readonly reject: (reason: any) => void
  public readonly promise: Promise<T>

  constructor() {
    let resolve: (value: T | PromiseLike<T>) => void
    let reject: (reason: any) => void

    
    this.promise = new Promise<T>((res, rej) => {
      resolve = res
      reject = rej
    })

    
    
    this.resolve = resolve!
    this.reject = reject!
  }
}
