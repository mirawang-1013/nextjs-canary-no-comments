
export type SortableRoute = {
  
  readonly sourcePage: string

  
  readonly page: string
}


export function getSegmentSpecificity(segment: string): number {
  
  if (!segment.includes('[')) {
    return 0
  }

  
  if (segment.startsWith('[[...') && segment.endsWith(']]')) {
    return 3
  }

  
  if (segment.startsWith('[...') && segment.endsWith(']')) {
    return 2
  }

  
  if (segment.startsWith('[') && segment.endsWith(']')) {
    return 1
  }

  
  return 0
}


export function compareRouteSegments(pathA: string, pathB: string): number {
  
  const segmentsA = pathA.split('/').filter(Boolean)
  const segmentsB = pathB.split('/').filter(Boolean)

  
  const maxLength = Math.max(segmentsA.length, segmentsB.length)

  for (let i = 0; i < maxLength; i++) {
    const segA = segmentsA[i] || ''
    const segB = segmentsB[i] || ''

    
    
    if (!segA && segB) return -1 
    if (segA && !segB) return 1 
    if (!segA && !segB) return 0 

    
    const specificityA = getSegmentSpecificity(segA)
    const specificityB = getSegmentSpecificity(segB)

    
    
    if (specificityA !== specificityB) {
      return specificityA - specificityB
    }

    
    
    if (segA !== segB) {
      return segA.localeCompare(segB)
    }

    
  }

  
  return 0
}


function compareSortableRoutes(a: SortableRoute, b: SortableRoute): number {
  
  
  const sourceResult = compareRouteSegments(a.sourcePage, b.sourcePage)
  if (sourceResult !== 0) return sourceResult

  
  
  return compareRouteSegments(a.page, b.page)
}


export function sortSortableRoutes(
  routes: readonly SortableRoute[]
): readonly SortableRoute[] {
  
  
  return [...routes].sort(compareSortableRoutes)
}


export function sortPages(pages: readonly string[]): readonly string[] {
  
  
  return [...pages].sort(compareRouteSegments)
}


export function sortSortableRouteObjects<T>(
  objects: readonly T[],
  getter: (object: T) => SortableRoute
): readonly T[] {
  
  const routes: Array<SortableRoute & { object: T }> = []
  for (const object of objects) {
    const route = getter(object)
    routes.push({ ...route, object })
  }

  
  routes.sort(compareSortableRoutes)

  
  return routes.map(({ object }) => object)
}


export function sortPageObjects<T>(
  objects: readonly T[],
  getter: (object: T) => string
): readonly T[] {
  const indexes: Record<string, number[]> = {}
  const pages: Set<string> = new Set()
  for (let i = 0; i < objects.length; i++) {
    const object = objects[i]
    const page = getter(object)
    indexes[page]?.push(i) || (indexes[page] = [i])
    pages.add(page)
  }

  
  const sortedPages = Array.from(pages).sort(compareRouteSegments)

  
  return sortedPages.reduce<T[]>((sortedObjects, page) => {
    
    for (const i of indexes[page]) {
      sortedObjects.push(objects[i])
    }

    
    return sortedObjects
  }, [])
}
