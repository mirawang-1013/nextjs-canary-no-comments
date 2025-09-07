import type { DynamicParam } from '../../../../server/app-render/app-render'
import type { OpaqueFallbackRouteParams } from '../../../../server/request/fallback-params'
import type { Params } from '../../../../server/request/params'
import type { DynamicParamTypesShort } from '../../app-router-types'
import { InvariantError } from '../../invariant-error'


function getParamValue(
  params: Params,
  segmentKey: string,
  fallbackRouteParams: OpaqueFallbackRouteParams | null
) {
  let value = params[segmentKey]

  if (fallbackRouteParams && fallbackRouteParams.has(segmentKey)) {
    
    
    const [searchValue] = fallbackRouteParams.get(segmentKey)!
    value = searchValue
  } else if (Array.isArray(value)) {
    value = value.map((i) => encodeURIComponent(i))
  } else if (typeof value === 'string') {
    value = encodeURIComponent(value)
  }

  return value
}


export function getDynamicParam(
  params: Params,
  segmentKey: string,
  dynamicParamType: DynamicParamTypesShort,
  pagePath: string,
  fallbackRouteParams: OpaqueFallbackRouteParams | null
): DynamicParam {
  let value: string | string[] | undefined = getParamValue(
    params,
    segmentKey,
    fallbackRouteParams
  )

  if (!value) {
    const isCatchall = dynamicParamType === 'c'
    const isOptionalCatchall = dynamicParamType === 'oc'

    if (isCatchall || isOptionalCatchall) {
      
      
      if (isOptionalCatchall) {
        return {
          param: segmentKey,
          value: null,
          type: dynamicParamType,
          treeSegment: [segmentKey, '', dynamicParamType],
        }
      }

      
      
      
      value = pagePath
        .split('/')
        
        .slice(1)
        
        .flatMap((pathSegment) => {
          const param = parseParameter(pathSegment)

          
          
          return (
            getParamValue(params, param.key, fallbackRouteParams) ?? param.key
          )
        })

      if (!value) {
        throw new InvariantError(
          `No value found for segment key: "${segmentKey}"`
        )
      }

      return {
        param: segmentKey,
        value,
        type: dynamicParamType,
        
        treeSegment: [segmentKey, value.join('/'), dynamicParamType],
      }
    } else {
      throw new InvariantError(
        `Unexpected dynamic param type: ${dynamicParamType}`
      )
    }
  }

  return {
    param: segmentKey,
    
    value,
    
    treeSegment: [
      segmentKey,
      Array.isArray(value) ? value.join('/') : value,
      dynamicParamType,
    ],
    type: dynamicParamType,
  }
}


export const PARAMETER_PATTERN = /^([^[]*)\[((?:\[[^\]]*\])|[^\]]+)\](.*)$/


export function parseParameter(param: string) {
  const match = param.match(PARAMETER_PATTERN)

  if (!match) {
    return parseMatchedParameter(param)
  }

  return parseMatchedParameter(match[2])
}


export function parseMatchedParameter(param: string) {
  const optional = param.startsWith('[') && param.endsWith(']')
  if (optional) {
    param = param.slice(1, -1)
  }
  const repeat = param.startsWith('...')
  if (repeat) {
    param = param.slice(3)
  }
  return { key: param, repeat, optional }
}
