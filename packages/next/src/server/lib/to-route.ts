
export function toRoute(pathname: string): string {
  return pathname.replace(/(?:\/index)?\/?$/, '') || '/'
}
