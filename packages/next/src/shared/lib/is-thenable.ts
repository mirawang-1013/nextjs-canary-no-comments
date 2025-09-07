
export function isThenable<T = unknown>(
  promise: Promise<T> | T
): promise is Promise<T> {
  return (
    promise !== null &&
    typeof promise === 'object' &&
    'then' in promise &&
    typeof promise.then === 'function'
  )
}
