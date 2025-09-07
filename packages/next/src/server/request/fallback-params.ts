import { collectFallbackRouteParams } from '../../build/segment-config/app/app-segments'
import type { FallbackRouteParam } from '../../build/static-paths/types'
import type { DynamicParamTypesShort } from '../../shared/lib/app-router-types'
import { InvariantError } from '../../shared/lib/invariant-error'
import { getRouteMatcher } from '../../shared/lib/router/utils/route-matcher'
import { getRouteRegex } from '../../shared/lib/router/utils/route-regex'
import { dynamicParamTypes } from '../app-render/get-short-dynamic-param-type'
import type AppPageRouteModule from '../route-modules/app-page/module'

function getParamKeys(page: string) {
  const pattern = getRouteRegex(page)
  const matcher = getRouteMatcher(pattern)

  
  return Object.keys(matcher(page))
}

export type OpaqueFallbackRouteParamValue = [
  
  searchValue: string,

  
  dynamicParamType: DynamicParamTypesShort,
]


export type OpaqueFallbackRouteParams = ReadonlyMap<
  string,
  OpaqueFallbackRouteParamValue
>


export type OpaqueFallbackRouteParamEntries =
  ReturnType<OpaqueFallbackRouteParams['entries']> extends MapIterator<
    [infer K, infer V]
  >
    ? ReadonlyArray<[K, V]>
    : never


export function createOpaqueFallbackRouteParams(
  fallbackRouteParams: readonly FallbackRouteParam[]
): OpaqueFallbackRouteParams | null {
  
  if (fallbackRouteParams.length === 0) return null

  
  
  
  const uniqueID = Math.random().toString(16).slice(2)

  const keys = new Map<string, OpaqueFallbackRouteParamValue>()

  
  
  for (const { paramName, paramType } of fallbackRouteParams) {
    keys.set(paramName, [
      `%%drp:${paramName}:${uniqueID}%%`,
      dynamicParamTypes[paramType],
    ])
  }

  return keys
}


export function getFallbackRouteParams(
  page: string,
  routeModule: AppPageRouteModule
) {
  
  const unknownParamKeys = new Set(getParamKeys(page))

  
  
  
  const pathSegments = page.split('/').filter(Boolean)

  const collected = collectFallbackRouteParams(routeModule)

  
  
  const fallbackRouteParams: FallbackRouteParam[] = []
  for (const fallbackRouteParam of collected) {
    if (fallbackRouteParam.isParallelRouteParam) {
      
      
      if (unknownParamKeys.has(fallbackRouteParam.paramName)) {
        
        
        continue
      }

      if (
        fallbackRouteParam.paramType === 'optional-catchall' ||
        fallbackRouteParam.paramType === 'catchall'
      ) {
        
        
        
        
        
        
        if (
          collected.some(
            (param) =>
              !param.isParallelRouteParam &&
              unknownParamKeys.has(param.paramName)
          )
        ) {
          fallbackRouteParams.push(fallbackRouteParam)
          continue
        }

        if (
          pathSegments.length === 0 &&
          fallbackRouteParam.paramType !== 'optional-catchall'
        ) {
          
          
          throw new InvariantError(
            `Unexpected empty path segments match for a pathname "${page}" with param "${fallbackRouteParam.paramName}" of type "${fallbackRouteParam.paramType}"`
          )
        }

        
        
        
        
      } else {
        
        
        throw new InvariantError(
          `Unexpected match for a pathname "${page}" with a param "${fallbackRouteParam.paramName}" of type "${fallbackRouteParam.paramType}"`
        )
      }
    } else if (unknownParamKeys.has(fallbackRouteParam.paramName)) {
      
      
      fallbackRouteParams.push(fallbackRouteParam)
    }
  }

  return createOpaqueFallbackRouteParams(fallbackRouteParams)
}
