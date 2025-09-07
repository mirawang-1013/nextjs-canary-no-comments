

const jest = require('jest-circus')
const expectMod = require('expect')

function setupGlobals() {
  globalThis.describe = jest.describe
  globalThis.it = jest.it
  globalThis.test = jest.test
  
  globalThis.expect = expectMod.expect

  
  
  globalThis.testGlobalExternalValue = { bar: '11' }

  
  globalThis.nsObj = function nsObj(obj) {
    Object.defineProperty(obj, Symbol.toStringTag, {
      value: 'Module',
    })
    return obj
  }
}

const uncaughtExceptions: string[] = []
const unhandledRejections: string[] = []

process.on('uncaughtException', (e) => {
  uncaughtExceptions.push(String(e))
})

process.on('unhandledRejection', (e) => {
  unhandledRejections.push(String(e))
})

export default async function run() {
  setupGlobals()

  await import('TESTS')

  let jestResult = await jest.run()
  
  
  const seen = new Set()
  jestResult = JSON.parse(
    JSON.stringify(jestResult, (k, v) => {
      if (v != null && typeof v === 'object') {
        if (!seen.has(v)) {
          seen.add(v)
          return v
        } else {
          return 'CIRCULAR_REFERENCE_REMOVED'
        }
      }
      return v
    })
  )

  
  await new Promise((resolve) => setTimeout(resolve, 0))

  return {
    jestResult,
    uncaughtExceptions,
    unhandledRejections,
  }
}
