

type Fn<T> = () => T
export function runInternalSourceMapped<T>(fn: Fn<T>): T {
  return fn()
}
