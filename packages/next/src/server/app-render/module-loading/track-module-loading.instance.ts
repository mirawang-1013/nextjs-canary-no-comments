import { CacheSignal } from '../cache-signal'
import { isThenable } from '../../../shared/lib/is-thenable'


let _moduleLoadingSignal: CacheSignal | null
function getModuleLoadingSignal() {
  if (!_moduleLoadingSignal) {
    _moduleLoadingSignal = new CacheSignal()
  }
  return _moduleLoadingSignal
}

export function trackPendingChunkLoad(promise: Promise<unknown>) {
  const moduleLoadingSignal = getModuleLoadingSignal()
  moduleLoadingSignal.trackRead(promise)
}

export function trackPendingImport(exportsOrPromise: unknown) {
  const moduleLoadingSignal = getModuleLoadingSignal()

  
  
  if (isThenable(exportsOrPromise)) {
    
    
    const promise = Promise.resolve(exportsOrPromise)
    moduleLoadingSignal.trackRead(promise)
  }
}


export function trackPendingModules(cacheSignal: CacheSignal): void {
  const moduleLoadingSignal = getModuleLoadingSignal()

  
  
  
  
  const unsubscribe = moduleLoadingSignal.subscribeToReads(cacheSignal)

  
  
  cacheSignal.cacheReady().then(unsubscribe)
}
