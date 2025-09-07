

export function asPathToSearchParams(asPath: string): URLSearchParams {
  return new URL(asPath, 'http://n').searchParams
}
