export function denormalizeAppPagePath(page: string): string {
  
  if (page === '/index') {
    return '/'
  }

  return page
}
