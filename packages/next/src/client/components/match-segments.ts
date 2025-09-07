import type { Segment } from '../../shared/lib/app-router-types'

export const matchSegment = (
  existingSegment: Segment,
  segment: Segment
): boolean => {
  
  if (typeof existingSegment === 'string') {
    if (typeof segment === 'string') {
      
      return existingSegment === segment
    }
    return false
  }

  if (typeof segment === 'string') {
    return false
  }
  return existingSegment[0] === segment[0] && existingSegment[1] === segment[1]
}
