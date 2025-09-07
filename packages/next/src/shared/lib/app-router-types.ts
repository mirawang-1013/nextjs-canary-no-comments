
import type { FetchServerResponseResult } from '../../client/components/router-reducer/fetch-server-response'
import type React from 'react'

export type LoadingModuleData =
  | [React.JSX.Element, React.ReactNode, React.ReactNode]
  | null


export type HeadData = React.ReactNode

export type ChildSegmentMap = Map<string, CacheNode>


export type CacheNode = ReadyCacheNode | LazyCacheNode

export type LazyCacheNode = {
  
  rsc: null

  
  prefetchRsc: React.ReactNode

  
  lazyData: Promise<FetchServerResponseResult> | null

  prefetchHead: HeadData | null

  head: HeadData

  loading: LoadingModuleData | Promise<LoadingModuleData>

  
  parallelRoutes: Map<string, ChildSegmentMap>

  
  navigatedAt: number
}

export type ReadyCacheNode = {
  
  rsc: React.ReactNode

  
  prefetchRsc: React.ReactNode

  
  lazyData: null
  prefetchHead: HeadData | null

  head: HeadData

  loading: LoadingModuleData | Promise<LoadingModuleData>

  parallelRoutes: Map<string, ChildSegmentMap>

  navigatedAt: number
}

export type DynamicParamTypes =
  | 'catchall'
  | 'catchall-intercepted'
  | 'optional-catchall'
  | 'dynamic'
  | 'dynamic-intercepted'

export type DynamicParamTypesShort = 'c' | 'ci' | 'oc' | 'd' | 'di'

export type Segment =
  | string
  | [
      
      paramName: string,
      
      
      
      
      
      
      paramCacheKey: string,
      
      dynamicParamType: DynamicParamTypesShort,
    ]


export type FlightRouterState = [
  segment: Segment,
  parallelRoutes: { [parallelRouterKey: string]: FlightRouterState },
  url?: string | null,
  
  refresh?:
    | 'refetch'
    | 'refresh'
    | 'inside-shared-layout'
    | 'metadata-only'
    | null,
  isRootLayout?: boolean,
  
  hasLoadingBoundary?: HasLoadingBoundary,
]

export const enum HasLoadingBoundary {
  
  SegmentHasLoadingBoundary = 1,
  
  
  SubtreeHasLoadingBoundary = 2,
  
  SubtreeHasNoLoadingBoundary = 3,
}


export type FlightSegmentPath =
  
  | any[]
  
  | [
      segment: Segment,
      parallelRouterKey: string,
      segment: Segment,
      parallelRouterKey: string,
      segment: Segment,
      parallelRouterKey: string,
    ]


export type CacheNodeSeedData = [
  segment: Segment,
  node: React.ReactNode | null,
  parallelRoutes: {
    [parallelRouterKey: string]: CacheNodeSeedData | null
  },
  loading: LoadingModuleData | Promise<LoadingModuleData>,
  isPartial: boolean,
  
  hasRuntimePrefetch: boolean,
]

export type FlightDataSegment = [
   Segment,
   FlightRouterState,
   CacheNodeSeedData | null, 
   HeadData,
   boolean,
]

export type FlightDataPath =
  
  | any[]
  
  | [
      
      ...FlightSegmentPath[],
      ...FlightDataSegment,
    ]


export type FlightData = Array<FlightDataPath> | string

export type ActionResult = Promise<any>

export type InitialRSCPayload = {
  
  b: string
  
  c: string[]
  
  i: boolean
  
  f: FlightDataPath[]
  
  m: Set<string> | undefined
  
  G: [React.ComponentType<any>, React.ReactNode | undefined]
  
  s: boolean
  
  S: boolean
}


export type NavigationFlightResponse = {
  
  b: string
  
  f: FlightData
  
  S: boolean
}


export type ActionFlightResponse = {
  
  a: ActionResult
  
  b: string
  
  f: FlightData
}

export type RSCPayload =
  | InitialRSCPayload
  | NavigationFlightResponse
  | ActionFlightResponse
