import { nextTestSetup } from 'e2e-utils'
import { Playwright as NextBrowser } from '../../../../lib/next-webdriver'
import type * as Playwright from 'playwright'
import { createRouterAct } from '../router-act'

describe('layout sharing in non-static prefetches', () => {
  const { next, isNextDev } = nextTestSetup({
    files: __dirname,
  })
  if (isNextDev) {
    it('disabled in development', () => {})
    return
  }

  
  
  
  

  
  

  it('runtime prefetches should omit layouts that were already prefetched with a runtime prefetch', async () => {
    

    let page: Playwright.Page
    const browser = await next.browser('/', {
      beforePageLoad(p: Playwright.Page) {
        page = p
      },
    })
    
    await using _ = defer(() => browser.deleteCookies())

    const act = createRouterAct(page)

    await browser.addCookie({ name: 'testCookie', value: 'testValue' })

    
    await act(async () => {
      const linkToggle = await browser.elementByCss(
        `input[data-prefetch="runtime"][data-link-accordion="/shared-layout/one"]`
      )
      await linkToggle.click()
    }, [
      
      {
        includes: 'Cookie from page: testValue',
      },
      
      {
        includes: 'Dynamic content',
        block: 'reject',
      },
    ])

    
    await act(async () => {
      const linkToggle = await browser.elementByCss(
        `input[data-prefetch="runtime"][data-link-accordion="/shared-layout/two"]`
      )
      await linkToggle.click()
    }, [
      
      {
        includes: 'Cookie from layout: testValue',
        block: 'reject',
      },
      
      {
        includes: 'Cookie from page: testValue',
      },
      
      {
        includes: 'Dynamic content',
        block: 'reject',
      },
    ])

    
    await act(async () => {
      await act(
        async () => {
          await browser.elementByCss(`a[href="/shared-layout/two"]`).click()
        },
        {
          
          
          includes: 'Dynamic content',
          block: true,
        }
      )
      expect(await browser.elementByCss('h2').text()).toEqual('Shared layout')
      expect(await browser.elementByCss('h1').text()).toEqual('Page two')
      expect(await browser.elementById('cookie-value-layout').text()).toEqual(
        'Cookie from layout: testValue'
      )
      expect(await browser.elementById('cookie-value-page').text()).toEqual(
        'Cookie from page: testValue'
      )
    })

    
    expect(await browser.elementByCss('h2').text()).toEqual('Shared layout')
    expect(await browser.elementByCss('h1').text()).toEqual('Page two')
    expect(await browser.elementById('cookie-value-layout').text()).toEqual(
      'Cookie from layout: testValue'
    )
    expect(await browser.elementById('cookie-value-page').text()).toEqual(
      'Cookie from page: testValue'
    )
    expect(await browser.elementById('dynamic-content-layout').text()).toEqual(
      'Dynamic content from layout'
    )
    expect(await browser.elementById('dynamic-content-page').text()).toEqual(
      'Dynamic content from page two'
    )
  })

  it('full prefetches should omit layouts that were already prefetched with a full prefetch', async () => {
    

    let page: Playwright.Page
    const browser = await next.browser('/', {
      beforePageLoad(p: Playwright.Page) {
        page = p
      },
    })
    
    await using _ = defer(() => browser.deleteCookies())

    const act = createRouterAct(page)

    await browser.addCookie({ name: 'testCookie', value: 'testValue' })

    
    await act(async () => {
      const linkToggle = await browser.elementByCss(
        `input[data-prefetch="full"][data-link-accordion="/shared-layout/one"]`
      )
      await linkToggle.click()
    }, [
      
      {
        includes: 'Dynamic content from page one',
      },
    ])

    
    await act(async () => {
      const linkToggle = await browser.elementByCss(
        `input[data-prefetch="full"][data-link-accordion="/shared-layout/two"]`
      )
      await linkToggle.click()
    }, [
      
      {
        includes: 'Dynamic content from layout',
        block: 'reject',
      },
      
      {
        includes: 'Dynamic content from page two',
      },
    ])

    
    await act(async () => {
      await browser.elementByCss(`a[href="/shared-layout/two"]`).click()
    }, 'no-requests')

    
    expect(await browser.elementByCss('h2').text()).toEqual('Shared layout')
    expect(await browser.elementByCss('h1').text()).toEqual('Page two')
    expect(await browser.elementById('dynamic-content-layout').text()).toEqual(
      'Dynamic content from layout'
    )
    expect(await browser.elementById('dynamic-content-page').text()).toEqual(
      'Dynamic content from page two'
    )
  })

  it('navigations should omit layouts that were already prefetched with a full prefetch', async () => {
    

    let page: Playwright.Page
    const browser = await next.browser('/', {
      beforePageLoad(p: Playwright.Page) {
        page = p
      },
    })
    
    await using _ = defer(() => browser.deleteCookies())

    const act = createRouterAct(page)

    await browser.addCookie({ name: 'testCookie', value: 'testValue' })

    
    await act(async () => {
      const linkToggle = await browser.elementByCss(
        `input[data-prefetch="full"][data-link-accordion="/shared-layout/one"]`
      )
      await linkToggle.click()
    }, [
      
      {
        includes: 'Dynamic content from page one',
      },
    ])

    
    await act(async () => {
      const linkToggle = await browser.elementByCss(
        `input[data-prefetch="auto"][data-link-accordion="/shared-layout/two"]`
      )
      await linkToggle.click()
    })

    
    await act(async () => {
      await browser.elementByCss(`a[href="/shared-layout/two"]`).click()
    }, [
      
      {
        includes: 'Dynamic content from layout',
        block: 'reject',
      },
      
      {
        includes: 'Dynamic content from page two',
      },
    ])

    
    expect(await browser.elementByCss('h2').text()).toEqual('Shared layout')
    expect(await browser.elementByCss('h1').text()).toEqual('Page two')
    expect(await browser.elementById('dynamic-content-layout').text()).toEqual(
      'Dynamic content from layout'
    )
    expect(await browser.elementById('dynamic-content-page').text()).toEqual(
      'Dynamic content from page two'
    )
  })

  it('runtime prefetches should omit layouts that were already prefetched with a full prefetch', async () => {
    

    let page: Playwright.Page
    const browser = await next.browser('/', {
      beforePageLoad(p: Playwright.Page) {
        page = p
      },
    })
    
    await using _ = defer(() => browser.deleteCookies())

    const act = createRouterAct(page)

    await browser.addCookie({ name: 'testCookie', value: 'testValue' })

    
    await act(async () => {
      const linkToggle = await browser.elementByCss(
        `input[data-prefetch="full"][data-link-accordion="/shared-layout/one"]`
      )
      await linkToggle.click()
    }, [
      
      {
        includes: 'Dynamic content from page one',
      },
    ])

    
    await act(async () => {
      const linkToggle = await browser.elementByCss(
        `input[data-prefetch="runtime"][data-link-accordion="/shared-layout/two"]`
      )
      await linkToggle.click()
    }, [
      
      {
        includes: 'Cookie from layout: testValue',
        block: 'reject',
      },
      
      {
        includes: 'Cookie from page: testValue',
      },
      
      {
        includes: 'Dynamic content',
        block: 'reject',
      },
    ])

    
    await act(async () => {
      await act(async () => {
        await browser.elementByCss(`a[href="/shared-layout/two"]`).click()
      }, [
        
        {
          includes: 'Cookie from layout: testValue',
          block: 'reject',
        },
        {
          
          
          includes: 'Dynamic content',
          block: true,
        },
      ])
      expect(await browser.elementByCss('h2').text()).toEqual('Shared layout')
      expect(await browser.elementByCss('h1').text()).toEqual('Page two')
      expect(await browser.elementById('cookie-value-layout').text()).toEqual(
        'Cookie from layout: testValue'
      )
      expect(await browser.elementById('cookie-value-page').text()).toEqual(
        'Cookie from page: testValue'
      )
    })

    
    expect(await browser.elementByCss('h2').text()).toEqual('Shared layout')
    expect(await browser.elementByCss('h1').text()).toEqual('Page two')
    expect(await browser.elementById('cookie-value-layout').text()).toEqual(
      'Cookie from layout: testValue'
    )
    expect(await browser.elementById('cookie-value-page').text()).toEqual(
      'Cookie from page: testValue'
    )
    expect(await browser.elementById('dynamic-content-layout').text()).toEqual(
      'Dynamic content from layout'
    )
    expect(await browser.elementById('dynamic-content-page').text()).toEqual(
      'Dynamic content from page two'
    )
  })

  it('full prefetches should include layouts that were only prefetched with a runtime prefetch', async () => {
    

    let page: Playwright.Page
    const browser = await next.browser('/', {
      beforePageLoad(p: Playwright.Page) {
        page = p
      },
    })
    
    await using _ = defer(() => browser.deleteCookies())

    const act = createRouterAct(page)

    await browser.addCookie({ name: 'testCookie', value: 'testValue' })

    
    await act(async () => {
      const linkToggle = await browser.elementByCss(
        `input[data-prefetch="runtime"][data-link-accordion="/shared-layout/one"]`
      )
      await linkToggle.click()
    }, [
      
      {
        includes: 'Cookie from page: testValue',
      },
      
      {
        includes: 'Dynamic content',
        block: 'reject',
      },
    ])

    
    await act(async () => {
      const linkToggle = await browser.elementByCss(
        `input[data-prefetch="full"][data-link-accordion="/shared-layout/two"]`
      )
      await linkToggle.click()
    }, [
      
      {
        includes: 'Dynamic content from layout',
      },
    ])

    
    await act(async () => {
      await browser.elementByCss(`a[href="/shared-layout/two"]`).click()
    }, 'no-requests')

    
    expect(await browser.elementByCss('h2').text()).toEqual('Shared layout')
    expect(await browser.elementByCss('h1').text()).toEqual('Page two')
    expect(await browser.elementById('cookie-value-layout').text()).toEqual(
      'Cookie from layout: testValue'
    )
    expect(await browser.elementById('cookie-value-page').text()).toEqual(
      'Cookie from page: testValue'
    )
    expect(await browser.elementById('dynamic-content-layout').text()).toEqual(
      'Dynamic content from layout'
    )
    expect(await browser.elementById('dynamic-content-page').text()).toEqual(
      'Dynamic content from page two'
    )
  })

  it('full prefetches should omit layouts that were prefetched with a runtime prefetch and had no dynamic holes', async () => {
    
    
    
    

    let page: Playwright.Page
    const browser = await next.browser('/', {
      beforePageLoad(p: Playwright.Page) {
        page = p
      },
    })
    
    await using _ = defer(() => browser.deleteCookies())

    const act = createRouterAct(page)

    await browser.addCookie({ name: 'testCookie', value: 'testValue' })

    
    await act(async () => {
      const linkToggle = await browser.elementByCss(
        `input[data-prefetch="runtime"][data-link-accordion="/runtime-prefetchable-layout/one"]`
      )
      await linkToggle.click()
    }, [
      
      {
        includes: 'Cookie from page: testValue',
      },
    ])

    
    await act(async () => {
      await browser
        .elementByCss(`a[href="/runtime-prefetchable-layout/one"]`)
        .click()
    }, 'no-requests')

    await browser.back()

    
    await act(async () => {
      const linkToggle = await browser.elementByCss(
        `input[data-prefetch="full"][data-link-accordion="/runtime-prefetchable-layout/two"]`
      )
      await linkToggle.click()
    }, [
      
      {
        includes: 'Cookie from layout',
        block: 'reject',
      },
      
      {
        includes: 'Dynamic content from page two',
      },
    ])

    
    await act(async () => {
      await browser
        .elementByCss(`a[href="/runtime-prefetchable-layout/two"]`)
        .click()
    }, 'no-requests')

    
    expect(await browser.elementByCss('h2').text()).toEqual('Shared layout')
    expect(await browser.elementByCss('h1').text()).toEqual('Page two')
    expect(await browser.elementById('cookie-value-layout').text()).toEqual(
      'Cookie from layout: testValue'
    )
    expect(await browser.elementById('cookie-value-page').text()).toEqual(
      'Cookie from page: testValue'
    )
    expect(await browser.elementById('dynamic-content-page').text()).toEqual(
      'Dynamic content from page two'
    )
  })

  it('navigations should omit layouts that were prefetched with a runtime prefetch and had no dynamic holes', async () => {
    
    
    
    

    let page: Playwright.Page
    const browser = await next.browser('/', {
      beforePageLoad(p: Playwright.Page) {
        page = p
      },
    })
    
    await using _ = defer(() => browser.deleteCookies())

    const act = createRouterAct(page)

    await browser.addCookie({ name: 'testCookie', value: 'testValue' })

    
    await act(async () => {
      const linkToggle = await browser.elementByCss(
        `input[data-prefetch="runtime"][data-link-accordion="/runtime-prefetchable-layout/one"]`
      )
      await linkToggle.click()
    }, [
      
      {
        includes: 'Cookie from page: testValue',
      },
    ])

    
    await act(async () => {
      await browser
        .elementByCss(`a[href="/runtime-prefetchable-layout/one"]`)
        .click()
    }, 'no-requests')

    await browser.back()

    
    await act(async () => {
      const linkToggle = await browser.elementByCss(
        `input[data-prefetch="auto"][data-link-accordion="/runtime-prefetchable-layout/two"]`
      )
      await linkToggle.click()
    }, [
      
      {
        includes: 'Shared layout',
        block: 'reject',
      },
      
      { includes: 'Page two' },
    ])

    
    await act(async () => {
      await browser
        .elementByCss(`a[href="/runtime-prefetchable-layout/two"]`)
        .click()
    }, [
      
      {
        includes: 'Cookie from layout',
        block: 'reject',
      },
      
      {
        includes: 'Dynamic content from page two',
      },
    ])

    
    expect(await browser.elementByCss('h2').text()).toEqual('Shared layout')
    expect(await browser.elementByCss('h1').text()).toEqual('Page two')
    expect(await browser.elementById('cookie-value-layout').text()).toEqual(
      'Cookie from layout: testValue'
    )
    expect(await browser.elementById('cookie-value-page').text()).toEqual(
      'Cookie from page: testValue'
    )
    expect(await browser.elementById('dynamic-content-page').text()).toEqual(
      'Dynamic content from page two'
    )
  })

  describe('segment-level prefetch config', () => {
    const clientNavigateToSegmentConfigPage = async (
      browser: NextBrowser,
      act: ReturnType<typeof createRouterAct>
    ) => {
      
      await act(async () => {
        const linkToggle = await browser.elementByCss(
          `input[data-link-accordion="/segment-config/runtime-prefetchable"]`
        )
        await linkToggle.click()
      }, [
        {
          includes: 'runtime-prefetchable-content-layout',
        },
      ])

      
      
      
      
      
      
      
      
      await act(async () => {
        await browser
          .elementByCss(`a[href="/segment-config/runtime-prefetchable"]`)
          .click()
      }, 'no-requests')
    }

    it('does not unnecessarily use a runtime prefetch for sub-pages of runtime-prefetchable layouts', async () => {
      let page: Playwright.Page
      const browser = await next.browser('/', {
        beforePageLoad(p: Playwright.Page) {
          page = p
        },
      })

      const act = createRouterAct(page)

      
      await clientNavigateToSegmentConfigPage(browser, act)

      
      
      await act(async () => {
        await browser
          .elementByCss(
            `input[data-link-accordion="/segment-config/runtime-prefetchable/configured-as-static"]`
          )
          .click()
      }, [
        
        { includes: 'static-content-layout', block: 'reject' },
        { includes: 'runtime-prefetchable-content-layout', block: 'reject' },

        
        { includes: 'static-content-page' },
        { includes: 'dynamic-content-page', block: 'reject' },
        { includes: 'runtime-prefetchable-content-page', block: 'reject' },
      ])
    })

    it('statically prefetches a fully-static page segment if all its runtime-prefetchable parents are available', async () => {
      let page: Playwright.Page
      const browser = await next.browser('/', {
        beforePageLoad(p: Playwright.Page) {
          page = p
        },
      })

      const act = createRouterAct(page)

      
      await clientNavigateToSegmentConfigPage(browser, act)

      
      
      await act(async () => {
        await browser
          .elementByCss(
            `input[data-link-accordion="/segment-config/runtime-prefetchable/fully-static"]`
          )
          .click()
      }, [
        
        { includes: 'static-content-layout', block: 'reject' },
        { includes: 'runtime-prefetchable-content-layout', block: 'reject' },

        
        { includes: 'static-content-page' },
      ])

      
      await act(async () => {
        await browser
          .elementByCss(
            `a[href="/segment-config/runtime-prefetchable/fully-static"]`
          )
          .click()
      }, 'no-requests')

      expect(
        await (await browser.elementById('static-content-page')).isVisible()
      ).toBeTrue()
    })

    it('uses a runtime prefetch for sub-pages of runtime-prefetchable layouts if requested', async () => {
      let page: Playwright.Page
      const browser = await next.browser('/', {
        beforePageLoad(p: Playwright.Page) {
          page = p
        },
      })

      const act = createRouterAct(page)

      
      await clientNavigateToSegmentConfigPage(browser, act)

      
      
      
      
      
      
      
      await act(async () => {
        await browser
          .elementByCss(
            `input[data-link-accordion="/segment-config/runtime-prefetchable/configured-as-runtime"]`
          )
          .click()
      }, [
        
        { includes: 'static-content-layout', block: 'reject' },
        { includes: 'runtime-prefetchable-content-layout', block: 'reject' },

        {
          
          
          includes: 'runtime-prefetchable-content-sub-layout',
          block: 'reject',
        },

        
        { includes: 'runtime-prefetchable-content-page' },
        { includes: 'dynamic-content-page', block: 'reject' },
      ])

      
      await act(async () => {
        
        await act(async () => {
          await browser
            .elementByCss(
              `a[href="/segment-config/runtime-prefetchable/configured-as-runtime"]`
            )
            .click()
        }, 'block')

        
        expect(
          await (
            await browser.elementById('static-content-sub-layout')
          ).isVisible()
        ).toBeTrue()
        expect(
          await (
            await browser.elementById(
              'runtime-prefetchable-fallback-sub-layout'
            )
          ).isVisible()
        ).toBeTrue()

        
        expect(
          await (await browser.elementById('static-content-page')).isVisible()
        ).toBeTrue()
        expect(
          await (
            await browser.elementById('runtime-prefetchable-content-page')
          ).isVisible()
        ).toBeTrue()
      })

      
      
      expect(
        await (
          await browser.elementById('runtime-prefetchable-content-sub-layout')
        ).isVisible()
      ).toBeTrue()
    })
  })
})

function defer(callback: () => Promise<void>) {
  return {
    [Symbol.asyncDispose]: callback,
  }
}
