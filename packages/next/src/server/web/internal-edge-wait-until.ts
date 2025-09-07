



const GLOBAL_KEY = Symbol.for('__next_internal_waitUntil__')

const state: {
  waitUntilCounter: number
  waitUntilResolve: () => void
  waitUntilPromise: Promise<void> | null
} =
  
  globalThis[GLOBAL_KEY] ||
  
  (globalThis[GLOBAL_KEY] = {
    waitUntilCounter: 0,
    waitUntilResolve: undefined,
    waitUntilPromise: null,
  })




function resolveOnePromise() {
  state.waitUntilCounter--
  if (state.waitUntilCounter === 0) {
    state.waitUntilResolve()
    state.waitUntilPromise = null
  }
}

export function internal_getCurrentFunctionWaitUntil() {
  return state.waitUntilPromise
}

export function internal_runWithWaitUntil<T>(fn: () => T): T {
  const result = fn()
  if (
    result &&
    typeof result === 'object' &&
    'then' in result &&
    'finally' in result &&
    typeof result.then === 'function' &&
    typeof result.finally === 'function'
  ) {
    if (!state.waitUntilCounter) {
      
      state.waitUntilPromise = new Promise<void>((resolve) => {
        state.waitUntilResolve = resolve
      })
    }
    state.waitUntilCounter++
    return result.finally(() => {
      resolveOnePromise()
    })
  }

  return result
}
