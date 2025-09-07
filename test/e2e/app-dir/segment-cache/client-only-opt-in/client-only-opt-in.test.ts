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

  it('prefetches a static page in a single request', async () => {
    let act: ReturnType<typeof createRouterAct>
    const browser = await next.browser('/', {
      beforePageLoad(p: Playwright.Page) {
        act = createRouterAct(p)
      },
    })

    
    
    
    
    
    const linkVisibilityToggle = await browser.elementByCss(
      'input[data-link-accordion="/static"]'
    )
    await act(
      async () => {
        await linkVisibilityToggle.click()
      },
      {
        
        includes: 'Static Content',
      }
    )

    
    
    const link = await browser.elementByCss('a[href="/static"]')
    await act(async () => {
      await link.click()
      const staticContent = await browser.elementById('static-content')
      expect(await staticContent.innerHTML()).toBe('Static Content')
    }, 'no-requests')
  })

  
  
  
  
  
  it.skip('prefetches a dynamic page (with PPR enabled)', async () => {
    let act: ReturnType<typeof createRouterAct>
    const browser = await next.browser('/', {
      beforePageLoad(p: Playwright.Page) {
        act = createRouterAct(p)
      },
    })

    const linkVisibilityToggle = await browser.elementByCss(
      'input[data-link-accordion="/dynamic-with-ppr"]'
    )
    await act(async () => {
      await linkVisibilityToggle.click()
    }, [
      
      {
        includes: 'Loading dynamic content...',
      },
      
      {
        block: 'reject',
        includes: 'Dynamic Content',
      },
    ])

    
    
    const link = await browser.elementByCss('a[href="/dynamic-with-ppr"]')
    await act(
      async () => {
        await link.click()
      },
      {
        includes: 'Dynamic Content',
      }
    )
    const dynamicContent = await browser.elementById('dynamic-content')
    expect(await dynamicContent.innerHTML()).toBe('Dynamic Content')
  })

  it('prefetches a dynamic page (without PPR enabled)', async () => {
    let act: ReturnType<typeof createRouterAct>
    const browser = await next.browser('/', {
      beforePageLoad(p: Playwright.Page) {
        act = createRouterAct(p)
      },
    })

    const linkVisibilityToggle = await browser.elementByCss(
      'input[data-link-accordion="/dynamic-without-ppr"]'
    )
    await act(async () => {
      await linkVisibilityToggle.click()
    }, [
      
      {
        includes: 'Loading dynamic content...',
      },
      
      {
        block: 'reject',
        includes: 'Dynamic Content',
      },
    ])

    
    
    const link = await browser.elementByCss('a[href="/dynamic-without-ppr"]')
    await act(
      async () => {
        await link.click()
      },
      {
        includes: 'Dynamic Content',
      }
    )
    const dynamicContent = await browser.elementById('dynamic-content')
    expect(await dynamicContent.innerHTML()).toBe('Dynamic Content')
  })
})
