import { nextTestSetup } from 'e2e-utils'
import { createRouterAct } from '../router-act'
import { Page } from 'playwright'

describe('segment cache (incremental opt in)', () => {
  const { next, isNextDev } = nextTestSetup({
    files: __dirname,
  })
  if (isNextDev) {
    test('ppr is disabled', () => {})
    return
  }

  async function testPrefetchDeduping(linkHref) {
    
    
    
    
    
    
    
    const prefetches = new Map()
    const duplicatePrefetches = new Map()
    const unexpectedResponses = []

    let currentPage: Page
    const browser = await next.browser('/', {
      async beforePageLoad(page) {
        currentPage = page
        await page.route('**/*', async (route) => {
          const request = route.request()
          const headers = await request.allHeaders()
          const isPrefetch =
            headers['rsc'] !== undefined &&
            headers['next-router-prefetch'] !== undefined
          if (isPrefetch) {
            const url = request.url()
            const prefetchInfo = {
              href: new URL(url).pathname,
              segment: headers['next-router-segment-prefetch'],
              base: headers['next-router-state-tree'] ?? null,
            }
            const key = JSON.stringify(prefetchInfo)
            if (prefetches.has(key)) {
              duplicatePrefetches.set(key, prefetchInfo)
            } else {
              prefetches.set(key, prefetchInfo)
            }
            const response = await page.request.fetch(request, {
              maxRedirects: 0,
            })
            const status = response.status()
            if (status !== 200) {
              unexpectedResponses.push({
                status,
                url,
                headers: response.headers(),
                response: await response.text(),
              })
            }
            return route.fulfill({ response })
          }
          route.continue()
        })
      },
    })

    
    
    const checkbox = await browser.elementByCss(
      `input[data-link-accordion="${linkHref}"]`
    )
    
    expect(await checkbox.isChecked()).toBe(false)

    
    await checkbox.click()
    await browser.elementByCss(`a[href="${linkHref}"]`)

    
    
    await checkbox.click() 
    await checkbox.click() 
    const link = await browser.elementByCss(`a[href="${linkHref}"]`)

    
    await link.click()

    
    await browser.elementById('page-content')
    expect(new URL(await browser.url()).pathname).toBe(linkHref)

    
    await currentPage.unrouteAll({ behavior: 'wait' })

    
    
    expect(prefetches).not.toBeEmpty()
    expect(duplicatePrefetches).toBeEmpty()
    expect(unexpectedResponses).toBeEmpty()
  }

  describe('multiple prefetches to same link are deduped', () => {
    it('page with PPR enabled', () => testPrefetchDeduping('/ppr-enabled'))
    it('page with PPR enabled, and has a dynamic param', () =>
      testPrefetchDeduping('/ppr-enabled/dynamic-param'))
    it('page with PPR disabled', () => testPrefetchDeduping('/ppr-disabled'))
    it('page with PPR disabled, and has a loading boundary', () =>
      testPrefetchDeduping('/ppr-disabled-with-loading-boundary'))
  })

  it('prefetches a dynamic route when PPR is disabled if it has a loading.tsx boundary', async () => {
    let act
    const browser = await next.browser('/', {
      beforePageLoad(p) {
        act = createRouterAct(p)
      },
    })

    
    
    
    await act(async () => {
      const checkbox = await browser.elementByCss(
        `input[data-link-accordion="/ppr-disabled-with-loading-boundary"]`
      )
      await checkbox.click()
    }, [
      
      { includes: 'Loading...' },
      
      { includes: 'Page content', block: 'reject' },
    ])

    
    await act(
      async () => {
        await browser
          .elementByCss(`a[href="/ppr-disabled-with-loading-boundary"]`)
          .click()
        
        
        const loadingBoundary = await browser.elementById('loading-boundary')
        expect(await loadingBoundary.text()).toBe('Loading...')
      },
      
      { includes: 'Page content' }
    )
    const pageContent = await browser.elementById('page-content')
    expect(await pageContent.text()).toBe('Page content')
  })

  it(
    'skips prefetching a dynamic route when PPR is disabled if everything up ' +
      'to its loading.tsx boundary is already cached',
    async () => {
      let act
      const browser = await next.browser('/', {
        beforePageLoad(p) {
          act = createRouterAct(p)
        },
      })

      
      
      
      await act(async () => {
        const checkbox = await browser.elementByCss(
          `input[data-link-accordion="/ppr-disabled-with-loading-boundary"]`
        )
        await checkbox.click()
      }, [
        
        { includes: 'Loading...' },
        
        { includes: 'Page content', block: 'reject' },
      ])

      
      
      await act(
        async () => {
          const checkbox = await browser.elementByCss(
            `input[data-link-accordion="/ppr-disabled-with-loading-boundary/child"]`
          )
          await checkbox.click()
        },
        { includes: 'Loading...', block: 'reject' }
      )

      
      await act(async () => {
        await browser
          .elementByCss(`a[href="/ppr-disabled-with-loading-boundary/child"]`)
          .click()
        
        
        const loadingBoundary = await browser.elementById('loading-boundary')
        expect(await loadingBoundary.text()).toBe('Loading...')
      }, [
        
        { includes: 'Child page content' },
        
        
        
        { includes: 'Loading...', block: 'reject' },
      ])
      const pageContent = await browser.elementById('child-page-content')
      expect(await pageContent.text()).toBe('Child page content')
    }
  )

  it('skips prefetching a dynamic route when PPR is disabled if it has no loading.tsx boundary', async () => {
    let act
    const browser = await next.browser('/', {
      beforePageLoad(p) {
        act = createRouterAct(p)
      },
    })

    
    
    
    
    await act(
      async () => {
        const checkbox = await browser.elementByCss(
          `input[data-link-accordion="/ppr-disabled"]`
        )
        await checkbox.click()
      },
      
      { includes: 'Page content', block: 'reject' }
    )

    
    await act(
      async () => {
        await browser.elementByCss(`a[href="/ppr-disabled"]`).click()
      },
      
      { includes: 'Page content' }
    )
    const pageContent = await browser.elementById('page-content')
    expect(await pageContent.text()).toBe('Page content')
  })

  it(
    'prefetches a shared layout on a PPR-enabled route that was previously ' +
      'omitted from a non-PPR-enabled route',
    async () => {
      let act
      const browser = await next.browser('/mixed-fetch-strategies', {
        beforePageLoad(p) {
          act = createRouterAct(p)
        },
      })

      
      
      
      await act(async () => {
        const checkbox = await browser.elementById('ppr-disabled')
        await checkbox.click()
      })

      
      
      
      await act(async () => {
        const checkbox = await browser.elementById('ppr-enabled')
        await checkbox.click()
      })

      
      await act(async () => {
        const link = await browser.elementByCss('#ppr-enabled + a')
        await link.click()

        
        
        await browser.elementById('page-loading-boundary')
      })
    }
  )

  it(
    'when a link is prefetched with <Link prefetch="unstable_forceStale">, no dynamic request ' +
      'is made on navigation',
    async () => {
      let act
      const browser = await next.browser('/mixed-fetch-strategies', {
        beforePageLoad(p) {
          act = createRouterAct(p)
        },
      })

      await act(
        async () => {
          const checkbox = await browser.elementById(
            'ppr-enabled-prefetch-true'
          )
          await checkbox.click()
        },
        {
          includes: 'Dynamic page content',
        }
      )

      
      const link = await browser.elementByCss('#ppr-enabled-prefetch-true + a')
      await act(
        async () => {
          await link.click()

          
          
          await browser.elementById('page-content')
        },
        
        'no-requests'
      )
    }
  )

  it(
    'when prefetching with prefetch="unstable_forceStale", refetches cache entries that only ' +
      'contain partial data',
    async () => {
      let act
      const browser = await next.browser('/mixed-fetch-strategies', {
        beforePageLoad(p) {
          act = createRouterAct(p)
        },
      })

      
      await act(
        async () => {
          const checkbox = await browser.elementById('ppr-enabled')
          await checkbox.click()
        },
        { includes: 'Loading (PPR shell of shared-layout)...' }
      )

      
      
      await act(
        async () => {
          const checkbox = await browser.elementById(
            'ppr-enabled-prefetch-true'
          )
          await checkbox.click()
        },
        {
          includes: 'Dynamic content in shared layout',
        }
      )

      
      const link = await browser.elementByCss('#ppr-enabled-prefetch-true + a')
      await act(
        async () => {
          await link.click()

          
          
          
          
          
          
          
          
          await browser.elementById('page-content')
        },
        
        'no-requests'
      )
    }
  )

  it(
    'when prefetching with prefetch="unstable_forceStale", refetches partial cache entries ' +
      "even if there's already a pending PPR request",
    async () => {
      
      
      
      

      let act
      const browser = await next.browser('/mixed-fetch-strategies', {
        beforePageLoad(p) {
          act = createRouterAct(p)
        },
      })

      
      
      
      await act(
        async () => {
          const checkbox = await browser.elementById('ppr-disabled')
          await checkbox.click()
        },
        { includes: 'Loading (has-loading-boundary/loading.tsx)...' }
      )

      
      await act(async () => {
        
        
        await act(
          async () => {
            const checkbox = await browser.elementById('ppr-enabled')
            await checkbox.click()
          },
          {
            
            
            
            includes: 'Loading (PPR shell of shared-layout)...',
            
            
            block: true,
          }
        )

        
        
        await act(
          async () => {
            const checkbox = await browser.elementById(
              'ppr-enabled-prefetch-true'
            )
            await checkbox.click()
          },
          
          {
            includes: 'Dynamic content in shared layout',
          }
        )
      })

      
      await act(
        async () => {
          const link = await browser.elementByCss(
            '#ppr-enabled-prefetch-true + a'
          )
          await link.click()

          
          
          
          
          
          
          
          
          await browser.elementById('page-content')
        },
        
        'no-requests'
      )
    }
  )

  it('fully prefetch a page with a dynamic title', async () => {
    let act
    const browser = await next.browser('/', {
      beforePageLoad(p) {
        act = createRouterAct(p)
      },
    })

    await act(
      async () => {
        const checkbox = await browser.elementByCss(
          'input[data-link-accordion="/ppr-disabled-dynamic-head?foo=yay"]'
        )
        await checkbox.click()
      },
      
      
      {
        includes: 'Dynamic Title: yay',
      }
    )

    
    
    
    await act(async () => {
      const link = await browser.elementByCss(
        'a[href="/ppr-disabled-dynamic-head?foo=yay"]'
      )
      await link.click()
      const pageContent = await browser.elementById('page-content')
      expect(await pageContent.text()).toBe('Page content')
      const title = await browser.eval(() => document.title)
      expect(title).toBe('Dynamic Title: yay')
    }, 'no-requests')
  })
})
