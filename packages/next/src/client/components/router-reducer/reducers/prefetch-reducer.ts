import type {
  PrefetchAction,
  ReducerState,
  ReadonlyReducerState,
} from '../router-reducer-types'
import { PromiseQueue } from '../../promise-queue'
import {
  getOrCreatePrefetchCacheEntry,
  prunePrefetchCache,
} from '../prefetch-cache-utils'
export const prefetchQueue = new PromiseQueue(5)

export const prefetchReducer = process.env.__NEXT_CLIENT_SEGMENT_CACHE
  ? identityReducerWhenSegmentCacheIsEnabled
  : prefetchReducerImpl

function identityReducerWhenSegmentCacheIsEnabled<T>(state: T): T {
  
  
  
  
  
  
  return state
}

function prefetchReducerImpl(
  state: ReadonlyReducerState,
  action: PrefetchAction
): ReducerState {
  
  prunePrefetchCache(state.prefetchCache)

  const { url } = action

  getOrCreatePrefetchCacheEntry({
    url,
    nextUrl: state.nextUrl,
    prefetchCache: state.prefetchCache,
    kind: action.kind,
    tree: state.tree,
    allowAliasing: true,
  })

  return state
}
