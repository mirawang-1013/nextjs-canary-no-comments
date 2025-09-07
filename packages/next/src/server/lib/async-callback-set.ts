export class AsyncCallbackSet {
  private callbacks: (() => Promise<void>)[] = []

  public add(callback: () => Promise<void>) {
    this.callbacks.push(callback)
  }

  public async runAll(): Promise<void> {
    if (!this.callbacks.length) {
      return
    }
    const callbacks = this.callbacks
    this.callbacks = []
    await Promise.allSettled(
      callbacks.map(
        
        async (f) => f()
      )
    )
  }
}
