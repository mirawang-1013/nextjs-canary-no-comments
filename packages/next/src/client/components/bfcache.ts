import type { FlightRouterState } from '../../shared/lib/app-router-types'
import { useState } from 'react'


const MAX_BF_CACHE_ENTRIES = process.env.__NEXT_ROUTER_BF_CACHE ? 3 : 1

export type RouterBFCacheEntry = {
  tree: FlightRouterState
  stateKey: string
  
  next: RouterBFCacheEntry | null
}


export function useRouterBFCache(
  activeTree: FlightRouterState,
  activeStateKey: string
): RouterBFCacheEntry {
  
  
  
  
  
  
  
  
  
  const [prevActiveEntry, setPrevActiveEntry] = useState<RouterBFCacheEntry>(
    () => {
      const initialEntry: RouterBFCacheEntry = {
        tree: activeTree,
        stateKey: activeStateKey,
        next: null,
      }
      return initialEntry
    }
  )

  if (prevActiveEntry.tree === activeTree) {
    
    
    return prevActiveEntry
  }

  
  
  
  
  
  

  
  
  const newActiveEntry: RouterBFCacheEntry = {
    tree: activeTree,
    stateKey: activeStateKey,
    next: null,
  }

  
  
  
  let n = 1
  let oldEntry: RouterBFCacheEntry | null = prevActiveEntry
  let clonedEntry: RouterBFCacheEntry = newActiveEntry
  while (oldEntry !== null && n < MAX_BF_CACHE_ENTRIES) {
    if (oldEntry.stateKey === activeStateKey) {
      
      
      
      
      
      
      
      clonedEntry.next = oldEntry.next
      break
    } else {
      
      n++
      const entry: RouterBFCacheEntry = {
        tree: oldEntry.tree,
        stateKey: oldEntry.stateKey,
        next: null,
      }
      clonedEntry.next = entry
      clonedEntry = entry
    }
    oldEntry = oldEntry.next
  }

  setPrevActiveEntry(newActiveEntry)
  return newActiveEntry
}
