import { createHrefFromUrl } from '../create-href-from-url'
import type {
  ReadonlyReducerState,
  ReducerState,
  RestoreAction,
} from '../router-reducer-types'
import { extractPathFromFlightRouterState } from '../compute-changed-path'
import { updateCacheNodeOnPopstateRestoration } from '../ppr-navigations'

export function restoreReducer(
  state: ReadonlyReducerState,
  action: RestoreAction
): ReducerState {
  const { url, tree } = action
  const href = createHrefFromUrl(url)
  
  
  
  
  
  
  const treeToRestore = tree || state.tree

  const oldCache = state.cache
  const newCache = process.env.__NEXT_PPR
    ? 
      
      
      
      updateCacheNodeOnPopstateRestoration(oldCache, treeToRestore)
    : oldCache

  return {
    
    canonicalUrl: href,
    pushRef: {
      pendingPush: false,
      mpaNavigation: false,
      
      preserveCustomHistoryState: true,
    },
    focusAndScrollRef: state.focusAndScrollRef,
    cache: newCache,
    prefetchCache: state.prefetchCache,
    
    tree: treeToRestore,
    nextUrl: extractPathFromFlightRouterState(treeToRestore) ?? url.pathname,
  }
}
