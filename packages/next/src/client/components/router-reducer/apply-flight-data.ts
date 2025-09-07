import type { CacheNode } from '../../../shared/lib/app-router-types'
import { fillLazyItemsTillLeafWithHead } from './fill-lazy-items-till-leaf-with-head'
import { fillCacheWithNewSubTreeData } from './fill-cache-with-new-subtree-data'
import type { PrefetchCacheEntry } from './router-reducer-types'
import type { NormalizedFlightData } from '../../flight-data-helpers'

export function applyFlightData(
  navigatedAt: number,
  existingCache: CacheNode,
  cache: CacheNode,
  flightData: NormalizedFlightData,
  prefetchEntry?: PrefetchCacheEntry
): boolean {
  
  const { tree: treePatch, seedData, head, isRootRender } = flightData

  
  if (seedData === null) {
    return false
  }

  if (isRootRender) {
    const rsc = seedData[1]
    const loading = seedData[3]
    cache.loading = loading
    cache.rsc = rsc
    
    
    
    
    
    cache.prefetchRsc = null
    fillLazyItemsTillLeafWithHead(
      navigatedAt,
      cache,
      existingCache,
      treePatch,
      seedData,
      head,
      prefetchEntry
    )
  } else {
    
    cache.rsc = existingCache.rsc
    
    
    
    cache.prefetchRsc = existingCache.prefetchRsc
    cache.parallelRoutes = new Map(existingCache.parallelRoutes)
    cache.loading = existingCache.loading
    
    fillCacheWithNewSubTreeData(
      navigatedAt,
      cache,
      existingCache,
      flightData,
      prefetchEntry
    )
  }

  return true
}
