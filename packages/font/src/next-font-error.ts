
export function nextFontError(message: string): never {
  const err = new Error(message)
  err.name = 'NextFontError'
  throw err
}
