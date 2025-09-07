import { nextTestSetup } from 'e2e-utils'
import type * as Playwright from 'playwright'
import { createRouterAct } from '../router-act'

describe('segment cache prefetch scheduling', () => {
  const { next, isNextDev } = nextTestSetup({
    files: __dirname,
  })
  if (isNextDev) {
    test('prefetching is disabled', () => {})
    return
  }

  it('increases the priority of a viewport-initiated prefetch on hover', async () => {
    let act: ReturnType<typeof createRouterAct>
    const browser = await next.browser('/cancellation', {
      beforePageLoad(p: Playwright.Page) {
        act = createRouterAct(p)
      },
    })

    const checkbox = await browser.elementByCss('input[type="checkbox"]')
    await act(
      async () => {
        
        
        
        
        await act(async () => {
          await checkbox.click()
        }, 'block')

        
        const link2 = await browser.elementByCss('a[href="/cancellation/2"]')
        await link2.hover()

        
        const link5 = await browser.elementByCss('a[href="/cancellation/5"]')
        await link5.hover()
      },
      
      [
        
        { includes: 'Content of page 5' },
        
        { includes: 'Content of page 2' },
        
        
        { includes: 'Content of page 4' },
      ]
    )
  })

  it('prioritizes prefetching the route trees before the segments', async () => {
    let act: ReturnType<typeof createRouterAct>
    const browser = await next.browser('/cancellation', {
      beforePageLoad(p: Playwright.Page) {
        act = createRouterAct(p)
      },
    })

    const checkbox = await browser.elementByCss('input[type="checkbox"]')

    await act(async () => {
      
      await checkbox.click()
    }, [
      
      
      
      
      
      
      
      
      
      
      

      
      { includes: '(min-width: 7px)' },
      { includes: '(min-width: 6px)' },
      { includes: '(min-width: 5px)' },
      { includes: '(min-width: 4px)' },
      { includes: '(min-width: 3px)' },

      
      { includes: 'Content of page 7' },
      { includes: 'Content of page 6' },
      { includes: 'Content of page 5' },
      { includes: 'Content of page 4' },
      { includes: 'Content of page 3' },
    ])
  })

  it('reserve special bandwidth for the most recently hovered link', async () => {
    let act: ReturnType<typeof createRouterAct>
    const browser = await next.browser('/cancellation', {
      beforePageLoad(p: Playwright.Page) {
        act = createRouterAct(p)
      },
    })

    const checkbox = await browser.elementByCss('input[type="checkbox"]')
    await act(async () => {
      
      
      
      
      await act(async () => {
        await checkbox.click()
      }, 'block')

      
      
      await act(async () => {
        const showMoreLinksButton = await browser.elementById('show-more-links')
        await showMoreLinksButton.click()
      }, 'no-requests')

      
      
      
      await act(async () => {
        
        
        
        const link2 = await browser.elementByCss('a[href="/cancellation/2"]')
        await link2.hover()

        
        const link3 = await browser.elementByCss('a[href="/cancellation/3"]')
        await link3.hover()
      }, [
        
        
        { includes: 'Content of page 3' },
        
        
        { includes: 'Content of page 2', block: 'reject' },
      ])
    }, [
      
      
      

      
      
      
      { includes: 'Content of page 2' },
      
      { includes: 'Content of page 8' },
      
      { includes: 'Content of page 5' },
    ])
  })

  it(
    'cancels a viewport-initiated prefetch if the link leaves the viewport ' +
      'before it finishes',
    async () => {
      let act: ReturnType<typeof createRouterAct>
      const browser = await next.browser('/cancellation', {
        beforePageLoad(p: Playwright.Page) {
          act = createRouterAct(p)
        },
      })

      const checkbox = await browser.elementByCss('input[type="checkbox"]')

      await act(
        async () => {
          
          
          
          
          
          
          await act(async () => {
            await checkbox.click()
          }, 'block')

          
          
          await checkbox.click()
        },
        
        
        
        
        
        
        
        
        'no-requests'
      )
    }
  )

  it("reschedules a link's prefetch when it re-enters the viewport", async () => {
    let act: ReturnType<typeof createRouterAct>
    const browser = await next.browser('/cancellation', {
      beforePageLoad(p: Playwright.Page) {
        act = createRouterAct(p)
      },
    })

    const checkbox = await browser.elementByCss('input[type="checkbox"]')

    await act(
      async () => {
        
        
        
        
        
        
        await act(async () => {
          await checkbox.click()
        }, 'block')

        
        
        await checkbox.click()
      },
      
      
      
      
      
      
      
      
      'no-requests'
    )

    
    
    await act(
      async () => {
        await checkbox.click()
      },
      
      
      { includes: 'Content of page 5' }
    )
  })
})
