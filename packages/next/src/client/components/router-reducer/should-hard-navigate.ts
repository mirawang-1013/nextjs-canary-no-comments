import type {
  FlightRouterState,
  FlightDataPath,
  Segment,
} from '../../../shared/lib/app-router-types'
import { getNextFlightSegmentPath } from '../../flight-data-helpers'
import { matchSegment } from '../match-segments'


export function shouldHardNavigate(
  flightSegmentPath: FlightDataPath,
  flightRouterState: FlightRouterState
): boolean {
  const [segment, parallelRoutes] = flightRouterState
  
  const [currentSegment, parallelRouteKey] = flightSegmentPath as [
    Segment,
    string,
  ]

  
  if (!matchSegment(currentSegment, segment)) {
    
    if (Array.isArray(currentSegment)) {
      return true
    }

    
    return false
  }
  const lastSegment = flightSegmentPath.length <= 2

  if (lastSegment) {
    return false
  }

  return shouldHardNavigate(
    getNextFlightSegmentPath(flightSegmentPath),
    parallelRoutes[parallelRouteKey]
  )
}
