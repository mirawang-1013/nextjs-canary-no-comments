import { nextTestSetup } from 'e2e-utils'
import { createRouterAct } from '../router-act'

describe('segment cache (search params shared loading state)', () => {
  const { next, isNextDev } = nextTestSetup({
    files: __dirname,
  })
  if (isNextDev) {
    test('prefetching is disabled', () => {})
    return
  }

  it(
    "if there's no matching prefetch entry for a page with particulular " +
      'search params, optimistically reuse a prefetch entry with the same ' +
      'pathname and different search params',
    async () => {
      let act: ReturnType<typeof createRouterAct>
      const browser = await next.browser(
        '/search-params-shared-loading-state',
        {
          beforePageLoad(page) {
            act = createRouterAct(page)
          },
        }
      )

      
      const revealFirstLink = await browser.elementByCss(
        'input[data-link-accordion="/search-params-shared-loading-state/target-page"]'
      )
      await act(
        async () => {
          await revealFirstLink.click()
        },
        {
          includes: 'Static content',
        }
      )

      
      await act(async () => {
        
        
        
        const revealSecondLink = await browser.elementByCss(
          'input[data-link-accordion="/search-params-shared-loading-state/target-page?param=test"]'
        )
        await act(async () => {
          await revealSecondLink.click()
        }, 'block')

        
        const link = await browser.elementByCss(
          'a[href="/search-params-shared-loading-state/target-page?param=test"]'
        )
        await act(
          async () => {
            await link.click()
          },
          
          
          
          
          'no-requests'
        )

        
        const staticContent = await browser.elementById('static-content')
        expect(await staticContent.text()).toBe('Static content')
        const searchParamsContent = await browser.elementById(
          'search-params-content'
        )
        expect(await searchParamsContent.text()).toBe(
          'Search param value: test'
        )
      }, 'no-requests')
    }
  )
})
