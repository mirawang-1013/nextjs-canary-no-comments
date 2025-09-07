import { cliLog } from './log'

export function injectRequestContext() {
  
  const _globalThis = globalThis

  
  _globalThis[Symbol.for('@next/request-context')] = {
    get() {
      return {
        waitUntil( promise) {
          cliLog('waitUntil from "@next/request-context" was called')
          promise.catch((err) => {
            console.error(err)
          })
        },
      }
    },
  }

  return () => {
    delete _globalThis[Symbol.for('@next/request-context')]
  }
}
