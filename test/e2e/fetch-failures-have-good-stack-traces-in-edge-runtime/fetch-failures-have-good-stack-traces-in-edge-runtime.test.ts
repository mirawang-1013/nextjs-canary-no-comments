import { nextTestSetup } from 'e2e-utils'
import webdriver from 'next-webdriver'
import { check } from 'next-test-utils'
import stripAnsi from 'strip-ansi'

describe('fetch failures have good stack traces in edge runtime', () => {
  const { next, isNextStart, isNextDev, skipped } = nextTestSetup({
    files: __dirname,
    
    skipDeployment: true,
  })

  if (skipped) {
    return
  }

  
  ;(process.env.IS_TURBOPACK_TEST && isNextStart ? it.skip : it)(
    'when awaiting `fetch` using an unknown domain, stack traces are preserved',
    async () => {
      const outputIndex = next.cliOutput.length
      const browser = await webdriver(next.url, '/api/unknown-domain')

      if (isNextStart) {
        
        expect(next.cliOutput.slice(outputIndex)).toMatch(
          /at.+\/pages\/api\/unknown-domain.js/
        )
      } else if (isNextDev) {
        
        expect(stripAnsi(next.cliOutput.slice(outputIndex))).toContain(
          '' +
            '\n ⨯ Error [TypeError]: fetch failed' +
            '\n    at anotherFetcher (src/fetcher.js:6:16)' +
            '\n    at fetcher (src/fetcher.js:2:16)' +
            '\n    at UnknownDomainEndpoint (pages/api/unknown-domain.js:6:16)' +
            '\n  4 |' +
            '\n  5 | async function anotherFetcher(...args) {' +
            '\n> 6 |   return await fetch(...args)' +
            '\n    |                ^' +
            '\n  7 | }' +
            '\n  8 |' +
            
            '\n ⨯ Error [TypeError]: fetch failed'
        )

        
        
        await expect(browser).toDisplayRedbox(`
         {
           "description": "fetch failed",
           "environmentLabel": null,
           "label": "Runtime TypeError",
           "source": "src/fetcher.js (6:16) @ anotherFetcher
         > 6 |   return await fetch(...args)
             |                ^",
           "stack": [
             "anotherFetcher src/fetcher.js (6:16)",
             "fetcher src/fetcher.js (2:16)",
             "UnknownDomainEndpoint pages/api/unknown-domain.js (6:16)",
           ],
         }
        `)
      }
    }
  )

  
  it.skip('when returning `fetch` using an unknown domain, stack traces are preserved', async () => {
    await webdriver(next.url, '/api/unknown-domain-no-await')

    await check(
      () => stripAnsi(next.cliOutput),
      /at.+\/pages\/api\/unknown-domain-no-await.ts:4/
    )
  })
})
