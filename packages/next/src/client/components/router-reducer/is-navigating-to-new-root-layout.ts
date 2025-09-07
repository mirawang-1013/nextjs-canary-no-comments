import type { FlightRouterState } from '../../../shared/lib/app-router-types'

export function isNavigatingToNewRootLayout(
  currentTree: FlightRouterState,
  nextTree: FlightRouterState
): boolean {
  
  const currentTreeSegment = currentTree[0]
  const nextTreeSegment = nextTree[0]

  
  
  
  if (Array.isArray(currentTreeSegment) && Array.isArray(nextTreeSegment)) {
    
    
    if (
      currentTreeSegment[0] !== nextTreeSegment[0] ||
      currentTreeSegment[2] !== nextTreeSegment[2]
    ) {
      return true
    }
  } else if (currentTreeSegment !== nextTreeSegment) {
    return true
  }

  
  if (currentTree[4]) {
    
    return !nextTree[4]
  }
  
  if (nextTree[4]) {
    return true
  }
  
  
  
  const currentTreeChild = Object.values(currentTree[1])[0]
  const nextTreeChild = Object.values(nextTree[1])[0]
  if (!currentTreeChild || !nextTreeChild) return true
  return isNavigatingToNewRootLayout(currentTreeChild, nextTreeChild)
}
