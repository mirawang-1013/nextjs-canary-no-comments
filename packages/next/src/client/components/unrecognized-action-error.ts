export class UnrecognizedActionError extends Error {
  constructor(...args: ConstructorParameters<typeof Error>) {
    super(...args)
    this.name = 'UnrecognizedActionError'
  }
}


export function unstable_isUnrecognizedActionError(
  error: unknown
): error is UnrecognizedActionError {
  return !!(
    error &&
    typeof error === 'object' &&
    error instanceof UnrecognizedActionError
  )
}
