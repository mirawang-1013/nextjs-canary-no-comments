import type { LoaderTree } from '../lib/app-dir-module'
import {
  HasLoadingBoundary,
  type FlightRouterState,
} from '../../shared/lib/app-router-types'
import type { GetDynamicParamFromSegment } from './app-render'
import { addSearchParamsIfPageSegment } from '../../shared/lib/segment'

function createFlightRouterStateFromLoaderTreeImpl(
  [segment, parallelRoutes, { layout, loading }]: LoaderTree,
  getDynamicParamFromSegment: GetDynamicParamFromSegment,
  searchParams: any,
  includeHasLoadingBoundary: boolean,
  didFindRootLayout: boolean
): FlightRouterState {
  const dynamicParam = getDynamicParamFromSegment(segment)
  const treeSegment = dynamicParam ? dynamicParam.treeSegment : segment

  const segmentTree: FlightRouterState = [
    addSearchParamsIfPageSegment(treeSegment, searchParams),
    {},
  ]

  
  if (!didFindRootLayout && typeof layout !== 'undefined') {
    didFindRootLayout = true
    segmentTree[4] = true
  }

  let childHasLoadingBoundary = false
  const children: FlightRouterState[1] = {}
  Object.keys(parallelRoutes).forEach((parallelRouteKey) => {
    const child = createFlightRouterStateFromLoaderTreeImpl(
      parallelRoutes[parallelRouteKey],
      getDynamicParamFromSegment,
      searchParams,
      includeHasLoadingBoundary,
      didFindRootLayout
    )
    if (
      includeHasLoadingBoundary &&
      child[5] !== HasLoadingBoundary.SubtreeHasNoLoadingBoundary
    ) {
      childHasLoadingBoundary = true
    }
    children[parallelRouteKey] = child
  })
  segmentTree[1] = children

  if (includeHasLoadingBoundary) {
    
    
    
    
    
    
    
    segmentTree[5] = loading
      ? HasLoadingBoundary.SegmentHasLoadingBoundary
      : childHasLoadingBoundary
        ? HasLoadingBoundary.SubtreeHasLoadingBoundary
        : HasLoadingBoundary.SubtreeHasNoLoadingBoundary
  }

  return segmentTree
}

export function createFlightRouterStateFromLoaderTree(
  loaderTree: LoaderTree,
  getDynamicParamFromSegment: GetDynamicParamFromSegment,
  searchParams: any
) {
  const includeHasLoadingBoundary = false
  const didFindRootLayout = false
  return createFlightRouterStateFromLoaderTreeImpl(
    loaderTree,
    getDynamicParamFromSegment,
    searchParams,
    includeHasLoadingBoundary,
    didFindRootLayout
  )
}

export function createRouteTreePrefetch(
  loaderTree: LoaderTree,
  getDynamicParamFromSegment: GetDynamicParamFromSegment
): FlightRouterState {
  
  
  
  const searchParams = {}
  
  
  const includeHasLoadingBoundary = true
  const didFindRootLayout = false
  return createFlightRouterStateFromLoaderTreeImpl(
    loaderTree,
    getDynamicParamFromSegment,
    searchParams,
    includeHasLoadingBoundary,
    didFindRootLayout
  )
}
