import { PAGE_SEGMENT_KEY } from '../segment'
import type { Segment as FlightRouterStateSegment } from '../app-router-types'


type Opaque<K, T> = T & { __brand: K }

export type SegmentRequestKeyPart = Opaque<'SegmentRequestKeyPart', string>
export type SegmentRequestKey = Opaque<'SegmentRequestKey', string>
export type SegmentCacheKeyPart = Opaque<'SegmentCacheKeyPart', string>
export type SegmentCacheKey = Opaque<'SegmentCacheKey', string>

export const ROOT_SEGMENT_REQUEST_KEY = '' as SegmentRequestKey
export const ROOT_SEGMENT_CACHE_KEY = '' as SegmentCacheKey

export function createSegmentRequestKeyPart(
  segment: FlightRouterStateSegment
): SegmentRequestKeyPart {
  if (typeof segment === 'string') {
    if (segment.startsWith(PAGE_SEGMENT_KEY)) {
      
      
      
      
      
      
      
      
      
      return PAGE_SEGMENT_KEY as SegmentRequestKeyPart
    }
    const safeName =
      
      
      
      segment === '/_not-found'
        ? '_not-found'
        : encodeToFilesystemAndURLSafeString(segment)
    
    
    return safeName as SegmentRequestKeyPart
  }

  const name = segment[0]
  const paramType = segment[2]
  const safeName = encodeToFilesystemAndURLSafeString(name)

  const encodedName = '$' + paramType + '$' + safeName
  return encodedName as SegmentRequestKeyPart
}

export function appendSegmentRequestKeyPart(
  parentRequestKey: SegmentRequestKey,
  parallelRouteKey: string,
  childRequestKeyPart: SegmentRequestKeyPart
): SegmentRequestKey {
  
  
  
  
  

  
  
  const slotKey =
    parallelRouteKey === 'children'
      ? childRequestKeyPart
      : `@${encodeToFilesystemAndURLSafeString(parallelRouteKey)}/${childRequestKeyPart}`
  return (parentRequestKey + '/' + slotKey) as SegmentRequestKey
}

export function createSegmentCacheKeyPart(
  requestKeyPart: SegmentRequestKeyPart,
  segment: FlightRouterStateSegment
): SegmentCacheKeyPart {
  if (typeof segment === 'string') {
    return requestKeyPart as any as SegmentCacheKeyPart
  }
  const paramValue = segment[1]
  const safeValue = encodeToFilesystemAndURLSafeString(paramValue)
  return (requestKeyPart + '$' + safeValue) as SegmentCacheKeyPart
}

export function appendSegmentCacheKeyPart(
  parentSegmentKey: SegmentCacheKey,
  parallelRouteKey: string,
  childCacheKeyPart: SegmentCacheKeyPart
): SegmentCacheKey {
  const slotKey =
    parallelRouteKey === 'children'
      ? childCacheKeyPart
      : `@${encodeToFilesystemAndURLSafeString(parallelRouteKey)}/${childCacheKeyPart}`
  return (parentSegmentKey + '/' + slotKey) as SegmentCacheKey
}






const simpleParamValueRegex = /^[a-zA-Z0-9\-_@]+$/

function encodeToFilesystemAndURLSafeString(value: string) {
  if (simpleParamValueRegex.test(value)) {
    return value
  }
  
  
  const base64url = btoa(value)
    .replace(/\+/g, '-') 
    .replace(/\
    .replace(/=+$/, '') 
  return '!' + base64url
}

export function convertSegmentPathToStaticExportFilename(
  segmentPath: string
): string {
  return `__next${segmentPath.replace(/\//g, '.')}.txt`
}
