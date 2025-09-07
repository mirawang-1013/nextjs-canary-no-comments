import { InvariantError } from '../../../shared/lib/invariant-error'
import { isThenable } from '../../../shared/lib/is-thenable'
import { trackPendingImport } from './track-module-loading.external'


export function trackDynamicImport<TExports extends Record<string, any>>(
  modulePromise: Promise<TExports>
): Promise<TExports> {
  if (process.env.NEXT_RUNTIME === 'edge') {
    throw new InvariantError(
      "Dynamic imports should not be instrumented in the edge runtime, because `cacheComponents` doesn't support it"
    )
  }

  if (!isThenable(modulePromise)) {
    
    throw new InvariantError(
      '`trackDynamicImport` should always receive a promise. Something went wrong in the dynamic imports transform.'
    )
  }

  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  trackPendingImport(modulePromise)

  return modulePromise
}
