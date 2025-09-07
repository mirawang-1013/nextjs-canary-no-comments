import { nextTestSetup } from 'e2e-utils'
import type * as Playwright from 'playwright'
import { createRouterAct } from '../router-act'

describe('runtime prefetching', () => {
  const { next, isNextDev, isNextDeploy } = nextTestSetup({
    files: __dirname,
  })
  if (isNextDev) {
    it('disabled in development', () => {})
    return
  }

  let currentCliOutputIndex = 0
  beforeEach(() => {
    resetCliOutput()
  })

  const getCliOutput = () => {
    if (next.cliOutput.length < currentCliOutputIndex) {
      
      currentCliOutputIndex = 0
    }
    return next.cliOutput.slice(currentCliOutputIndex)
  }

  const resetCliOutput = () => {
    currentCliOutputIndex = next.cliOutput.length
  }

  describe.each([
    {
      description: 'in a page',
      prefix: 'in-page',
    },
    {
      description: 'in a private cache',
      prefix: 'in-private-cache',
    },
    {
      description: 'passed to a public cache',
      prefix: 'passed-to-public-cache',
    },
  ])('$description', ({ prefix }) => {
    it('includes dynamic params, but not dynamic content', async () => {
      let page: Playwright.Page
      const browser = await next.browser('/', {
        beforePageLoad(p: Playwright.Page) {
          page = p
        },
      })
      const act = createRouterAct(page)

      
      await act(async () => {
        const linkToggle = await browser.elementByCss(
          `input[data-link-accordion="/${prefix}/dynamic-params/123"]`
        )
        await linkToggle.click()
      }, [
        
        {
          includes: 'Param: 123',
        },
        
        {
          includes: 'Dynamic content',
          block: 'reject',
        },
      ])

      
      await act(async () => {
        const linkToggle = await browser.elementByCss(
          `input[data-link-accordion="/${prefix}/dynamic-params/456"]`
        )
        await linkToggle.click()
      }, [
        
        {
          includes: 'Param: 456',
        },
        
        {
          includes: 'Dynamic content',
          block: 'reject',
        },
      ])

      
      await act(async () => {
        await act(
          async () => {
            await browser
              .elementByCss(`a[href="/${prefix}/dynamic-params/123"]`)
              .click()
          },
          {
            
            
            includes: 'Dynamic content',
            block: true,
          }
        )
        expect(await browser.elementById('param-value').text()).toEqual(
          'Param: 123'
        )
      })
      
      expect(await browser.elementById('param-value').text()).toEqual(
        'Param: 123'
      )
      expect(await browser.elementById('dynamic-content').text()).toEqual(
        'Dynamic content'
      )

      await browser.back()

      
      await act(async () => {
        const linkToggle = await browser.elementByCss(
          `input[data-link-accordion="/${prefix}/dynamic-params/456"]`
        )
        await linkToggle.click()
      }, 'no-requests')

      
      await act(async () => {
        await act(
          async () => {
            await browser
              .elementByCss(`a[href="/${prefix}/dynamic-params/456"]`)
              .click()
          },
          {
            
            
            includes: 'Dynamic content',
            block: true,
          }
        )
        expect(await browser.elementById('param-value').text()).toEqual(
          'Param: 456'
        )
      })
      
      expect(await browser.elementById('param-value').text()).toEqual(
        'Param: 456'
      )
      expect(await browser.elementById('dynamic-content').text()).toEqual(
        'Dynamic content'
      )
    })

    it('includes root params, but not dynamic content', async () => {
      let page: Playwright.Page
      const browser = await next.browser('/with-root-param/en', {
        beforePageLoad(p: Playwright.Page) {
          page = p
        },
      })
      const act = createRouterAct(page)

      
      await act(async () => {
        const linkToggle = await browser.elementByCss(
          `input[data-link-accordion="/with-root-param/en/${prefix}/root-params"]`
        )
        await linkToggle.click()
      }, [
        
        {
          includes: 'Lang: en',
        },
        
        {
          includes: 'Dynamic content',
          block: 'reject',
        },
      ])

      
      if (!isNextDeploy) {
        
        await act(async () => {
          const linkToggle = await browser.elementByCss(
            `input[data-link-accordion="/with-root-param/de/${prefix}/root-params"]`
          )
          await linkToggle.click()
        }, [
          
          {
            includes: 'Lang: de',
          },
          
          {
            includes: 'Dynamic content',
            block: 'reject',
          },
        ])
      }

      
      await act(async () => {
        await act(
          async () => {
            await browser
              .elementByCss(
                `a[href="/with-root-param/en/${prefix}/root-params"]`
              )
              .click()
          },
          {
            
            
            includes: 'Dynamic content',
            block: true,
          }
        )
        expect(await browser.elementById('root-param-value').text()).toEqual(
          'Lang: en'
        )
      })
      
      expect(await browser.elementById('root-param-value').text()).toEqual(
        'Lang: en'
      )
      expect(await browser.elementById('dynamic-content').text()).toEqual(
        'Dynamic content'
      )

      
      if (!isNextDeploy) {
        await browser.back()

        
        await act(async () => {
          const linkToggle = await browser.elementByCss(
            `input[data-link-accordion="/with-root-param/de/${prefix}/root-params"]`
          )
          await linkToggle.click()
        }, 'no-requests')

        
        await act(async () => {
          await act(
            async () => {
              await browser
                .elementByCss(
                  `a[href="/with-root-param/de/${prefix}/root-params"]`
                )
                .click()
            },
            {
              
              
              includes: 'Dynamic content',
              block: true,
            }
          )
          expect(await browser.elementById('root-param-value').text()).toEqual(
            'Lang: de'
          )
        })
        
        expect(await browser.elementById('root-param-value').text()).toEqual(
          'Lang: de'
        )
        expect(await browser.elementById('dynamic-content').text()).toEqual(
          'Dynamic content'
        )
      }
    })

    it('includes search params, but not dynamic content', async () => {
      let page: Playwright.Page
      const browser = await next.browser('/', {
        beforePageLoad(p: Playwright.Page) {
          page = p
        },
      })
      const act = createRouterAct(page)

      
      await act(async () => {
        const linkToggle = await browser.elementByCss(
          `input[data-link-accordion="/${prefix}/search-params?searchParam=123"]`
        )
        await linkToggle.click()
      }, [
        
        {
          includes: 'Search param: 123',
        },
        
        {
          includes: 'Dynamic content',
          block: 'reject',
        },
      ])

      
      await act(async () => {
        const linkToggle = await browser.elementByCss(
          `input[data-link-accordion="/${prefix}/search-params?searchParam=456"]`
        )
        await linkToggle.click()
      }, [
        
        {
          includes: 'Search param: 456',
        },
        
        {
          includes: 'Dynamic content',
          block: 'reject',
        },
      ])

      
      await act(async () => {
        await act(
          async () => {
            await browser
              .elementByCss(
                `a[href="/${prefix}/search-params?searchParam=123"]`
              )
              .click()
          },
          {
            
            
            includes: 'Dynamic content',
            block: true,
          }
        )
        expect(await browser.elementById('search-param-value').text()).toEqual(
          'Search param: 123'
        )
      })
      
      expect(await browser.elementById('search-param-value').text()).toEqual(
        'Search param: 123'
      )
      expect(await browser.elementById('dynamic-content').text()).toEqual(
        'Dynamic content'
      )

      await browser.back()

      
      await act(async () => {
        const linkToggle = await browser.elementByCss(
          `input[data-link-accordion="/${prefix}/search-params?searchParam=456"]`
        )
        await linkToggle.click()
      }, 'no-requests')

      
      await act(
        async () => {
          await browser
            .elementByCss(`a[href="/${prefix}/search-params?searchParam=456"]`)
            .click()
        },
        {
          
          includes: 'Dynamic content',
        }
      )
      expect(await browser.elementById('search-param-value').text()).toEqual(
        'Search param: 456'
      )
      expect(await browser.elementById('dynamic-content').text()).toEqual(
        'Dynamic content'
      )
    })

    it('includes cookies, but not dynamic content', async () => {
      let page: Playwright.Page
      const browser = await next.browser('/', {
        beforePageLoad(p: Playwright.Page) {
          page = p
        },
      })
      
      await using _ = defer(() => browser.deleteCookies())

      const act = createRouterAct(page)

      await browser.addCookie({ name: 'testCookie', value: 'initialValue' })

      
      await act(async () => {
        const linkToggle = await browser.elementByCss(
          `input[data-link-accordion="/${prefix}/cookies"]`
        )
        await linkToggle.click()
      }, [
        
        {
          includes: 'Cookie: initialValue',
        },
        
        {
          includes: 'Dynamic content',
          block: 'reject',
        },
      ])

      
      await act(async () => {
        await act(
          async () => {
            await browser.elementByCss(`a[href="/${prefix}/cookies"]`).click()
          },
          {
            
            
            includes: 'Dynamic content',
            block: true,
          }
        )
        expect(await browser.elementById('cookie-value').text()).toEqual(
          'Cookie: initialValue'
        )
      })
      
      expect(await browser.elementById('cookie-value').text()).toEqual(
        'Cookie: initialValue'
      )
      expect(await browser.elementById('dynamic-content').text()).toEqual(
        'Dynamic content'
      )

      
      
      
      await browser.elementByCss('input[name="cookie"]').type('updatedValue')
      await browser.elementByCss('[type="submit"]').click()

      
      await browser.back()

      
      await act(async () => {
        const linkToggle = await browser.elementByCss(
          `input[data-link-accordion="/${prefix}/cookies"]`
        )
        await linkToggle.click()
      }, [
        
        {
          includes: 'Cookie: updatedValue',
        },
        
        {
          includes: 'Dynamic content',
          block: 'reject',
        },
      ])

      
      await act(async () => {
        await act(
          async () => {
            await browser.elementByCss(`a[href="/${prefix}/cookies"]`).click()
          },
          {
            includes: 'Dynamic content',
            block: true,
          }
        )
        expect(await browser.elementById('cookie-value').text()).toEqual(
          'Cookie: updatedValue'
        )
      })

      expect(await browser.elementById('cookie-value').text()).toEqual(
        'Cookie: updatedValue'
      )
      expect(await browser.elementById('dynamic-content').text()).toEqual(
        'Dynamic content'
      )
    })

    it('can completely prefetch a page that uses cookies and no uncached IO', async () => {
      let page: Playwright.Page
      const browser = await next.browser('/', {
        beforePageLoad(p: Playwright.Page) {
          page = p
        },
      })
      
      await using _ = defer(() => browser.deleteCookies())

      const act = createRouterAct(page)

      await browser.addCookie({ name: 'testCookie', value: 'initialValue' })

      
      await act(async () => {
        const linkToggle = await browser.elementByCss(
          `input[data-link-accordion="/${prefix}/cookies-only"]`
        )
        await linkToggle.click()
      }, [
        
        {
          includes: 'Cookie: initialValue',
        },
      ])

      
      await act(
        async () => {
          await browser
            .elementByCss(`a[href="/${prefix}/cookies-only"]`)
            .click()
        },
        
        'no-requests'
      )
      expect(await browser.elementById('cookie-value').text()).toEqual(
        'Cookie: initialValue'
      )
    })
  })

  describe('should not cache runtime prefetch responses in the browser cache or server-side', () => {
    

    it.each([
      { description: 'in a page', prefix: 'in-page' },
      { description: 'in a private cache', prefix: 'in-private-cache' },
    ])(
      'different cookies should return different prefetch results - $description',
      async ({ prefix }) => {
        let page: Playwright.Page
        const browser = await next.browser('/', {
          beforePageLoad(p: Playwright.Page) {
            page = p
          },
        })
        
        await using _ = defer(() => browser.deleteCookies())

        const act = createRouterAct(page)

        await browser.addCookie({ name: 'testCookie', value: 'initialValue' })

        
        await act(async () => {
          const linkToggle = await browser.elementByCss(
            `input[data-link-accordion="/${prefix}/cookies-only"]`
          )
          await linkToggle.click()
        }, [
          
          {
            includes: 'Cookie: initialValue',
          },
        ])

        
        await browser.addCookie({ name: 'testCookie', value: 'updatedValue' })
        await browser.refresh()

        
        await act(async () => {
          const linkToggle = await browser.elementByCss(
            `input[data-link-accordion="/${prefix}/cookies-only"]`
          )
          await linkToggle.click()
        }, [
          
          
          {
            includes: 'Cookie: updatedValue',
          },
        ])
      }
    )

    it('private caches should return new results on each request', async () => {
      let page: Playwright.Page
      const browser = await next.browser('/', {
        beforePageLoad(p: Playwright.Page) {
          page = p
        },
      })
      
      await using _ = defer(() => browser.deleteCookies())

      const act = createRouterAct(page)

      
      await act(async () => {
        const linkToggle = await browser.elementByCss(
          `input[data-link-accordion="/in-private-cache/date-now"]`
        )
        await linkToggle.click()
      }, [
        
        {
          includes: 'Timestamp: ',
        },
      ])

      
      let firstTimestampValue: string
      await act(async () => {
        await act(
          async () => {
            await browser
              .elementByCss(`a[href="/in-private-cache/date-now"]`)
              .click()
          },
          
          
          'block'
        )
        firstTimestampValue = await browser.elementById('timestamp').text()
      })

      
      await browser.back()
      await browser.refresh()

      
      await act(async () => {
        const linkToggle = await browser.elementByCss(
          `input[data-link-accordion="/in-private-cache/date-now"]`
        )
        await linkToggle.click()
      }, [
        
        {
          includes: 'Timestamp: ',
        },
      ])

      
      let secondTimestampValue: string
      await act(async () => {
        await act(
          async () => {
            await browser
              .elementByCss(`a[href="/in-private-cache/date-now"]`)
              .click()
          },
          
          
          'block'
        )
        secondTimestampValue = await browser.elementById('timestamp').text()
      })

      
      expect(firstTimestampValue).not.toEqual(secondTimestampValue)
    })
  })

  it('can completely prefetch a page that is fully static', async () => {
    let page: Playwright.Page
    const browser = await next.browser('/', {
      beforePageLoad(p: Playwright.Page) {
        page = p
      },
    })

    const act = createRouterAct(page)

    
    await act(async () => {
      const linkToggle = await browser.elementByCss(
        `input[data-link-accordion="/fully-static"]`
      )
      await linkToggle.click()
    }, [
      {
        includes: 'Hello from a fully static page!',
      },
    ])

    
    await act(
      async () => {
        await browser.elementByCss(`a[href="/fully-static"]`).click()
      },
      
      'no-requests'
    )
    expect(await browser.elementByCss('p#intro').text()).toBe(
      'Hello from a fully static page!'
    )
  })

  describe('cache stale time handling', () => {
    it.each([
      {
        
        
        description:
          'includes short-lived public caches with a long enough staleTime',
        staticContent: 'This page uses a short-lived public cache',
        path: '/caches/public-short-expire-long-stale',
      },
      {
        
        
        
        description: 'includes public caches with cacheLife("seconds")',
        staticContent: 'This page uses a short-lived public cache',
        path: '/caches/public-seconds',
      },
      {
        
        
        
        description: 'includes private caches with cacheLife("seconds")',
        staticContent: 'This page uses a short-lived private cache',
        path: '/caches/private-seconds',
      },
    ])('$description', async ({ path, staticContent }) => {
      let page: Playwright.Page
      const browser = await next.browser('/', {
        beforePageLoad(p: Playwright.Page) {
          page = p
        },
      })
      const act = createRouterAct(page)

      const DYNAMICALLY_PREFETCHABLE_CONTENT = 'Short-lived cached content'

      
      await act(async () => {
        const linkToggle = await browser.elementByCss(
          `input[data-prefetch="auto"][data-link-accordion="${path}"]`
        )
        await linkToggle.click()
      }, [
        
        {
          includes: staticContent,
        },
        
        {
          includes: DYNAMICALLY_PREFETCHABLE_CONTENT,
          block: 'reject',
        },
      ])

      
      await act(async () => {
        const linkToggle = await browser.elementByCss(
          `input[data-prefetch="runtime"][data-link-accordion="${path}"]`
        )
        await linkToggle.click()
      }, [
        
        {
          includes: DYNAMICALLY_PREFETCHABLE_CONTENT,
        },
      ])

      
      
      await act(async () => {
        await browser.elementByCss(`a[href="${path}"]`).click()
      }, 'no-requests')

      expect(await browser.elementByCss('main').text()).toInclude(
        DYNAMICALLY_PREFETCHABLE_CONTENT
      )
    })

    it('omits short-lived public caches with a short enough staleTime', async () => {
      

      let page: Playwright.Page
      const browser = await next.browser('/', {
        beforePageLoad(p: Playwright.Page) {
          page = p
        },
      })
      const act = createRouterAct(page)

      const STATIC_CONTENT = 'This page uses a short-lived public cache'
      const DYNAMIC_CONTENT = 'Short-lived cached content'

      
      await act(async () => {
        const linkToggle = await browser.elementByCss(
          `input[data-prefetch="auto"][data-link-accordion="/caches/public-short-expire-short-stale"]`
        )
        await linkToggle.click()
      }, [
        
        {
          includes: STATIC_CONTENT,
        },
        
        
        {
          includes: DYNAMIC_CONTENT,
          block: 'reject',
        },
      ])

      
      
      
      
      await act(async () => {
        const linkToggle = await browser.elementByCss(
          `input[data-prefetch="runtime"][data-link-accordion="/caches/public-short-expire-short-stale"]`
        )
        await linkToggle.click()
      }, [
        
        {
          includes: STATIC_CONTENT,
        },
        
        
        {
          includes: DYNAMIC_CONTENT,
          block: 'reject',
        },
      ])

      
      await act(async () => {
        await act(
          async () => {
            await browser
              .elementByCss(`a[href="/caches/public-short-expire-short-stale"]`)
              .click()
          },
          {
            
            
            includes: DYNAMIC_CONTENT,
            block: true,
          }
        )
        expect(await browser.elementById('intro').text()).toInclude(
          STATIC_CONTENT
        )
      })

      
      expect(await browser.elementById('intro').text()).toInclude(
        STATIC_CONTENT
      )
      expect(await browser.elementById('cached-value').text()).toMatch(/\d+/)
    })

    it('omits private caches with a short enough staleTime', async () => {
      

      let page: Playwright.Page
      const browser = await next.browser('/', {
        beforePageLoad(p: Playwright.Page) {
          page = p
        },
      })
      const act = createRouterAct(page)

      const STATIC_CONTENT = 'This page uses a short-lived private cache'
      const DYNAMIC_CONTENT = 'Short-lived cached content'

      
      await act(async () => {
        const linkToggle = await browser.elementByCss(
          `input[data-prefetch="auto"][data-link-accordion="/caches/private-short-stale"]`
        )
        await linkToggle.click()
      }, [
        
        {
          includes: STATIC_CONTENT,
        },
        
        
        {
          includes: DYNAMIC_CONTENT,
          block: 'reject',
        },
      ])

      
      await act(async () => {
        const linkToggle = await browser.elementByCss(
          `input[data-prefetch="runtime"][data-link-accordion="/caches/private-short-stale"]`
        )
        await linkToggle.click()
      }, [
        
        {
          includes: STATIC_CONTENT,
        },
        
        
        {
          includes: DYNAMIC_CONTENT,
          block: 'reject',
        },
      ])

      
      await act(async () => {
        await act(
          async () => {
            await browser
              .elementByCss(`a[href="/caches/private-short-stale"]`)
              .click()
          },
          {
            
            
            includes: DYNAMIC_CONTENT,
            block: true,
          }
        )
        expect(await browser.elementById('intro').text()).toInclude(
          STATIC_CONTENT
        )
      })

      
      expect(await browser.elementById('intro').text()).toInclude(
        STATIC_CONTENT
      )
      const cachedValue1 = await browser.elementById('cached-value').text()
      expect(cachedValue1).toMatch(/\d+/)

      
      await browser.back()

      
      await act(async () => {
        const linkToggle = await browser.elementByCss(
          `input[data-link-accordion="/caches/private-short-stale"]`
        )
        await linkToggle.click()
      }, 'no-requests')

      
      await act(async () => {
        await act(
          async () => {
            await browser
              .elementByCss(`a[href="/caches/private-short-stale"]`)
              .click()
          },
          {
            
            
            includes: 'Short-lived cached content',
            block: true,
          }
        )
        expect(await browser.elementById('intro').text()).toInclude(
          STATIC_CONTENT
        )
      })

      
      
      
      const cachedValue2 = await browser.elementById('cached-value').text()
      expect(cachedValue2).toMatch(/\d+/)

      expect(cachedValue1).not.toEqual(cachedValue2)
    })
  })

  describe('errors', () => {
    it.each([
      {
        description: 'when sync IO is used after awaiting cookies()',
        path: '/errors/sync-io-after-runtime-api/cookies',
      },
      
      
      
      
      
      
      
      
      
      
      
      {
        description: 'when sync IO is used after awaiting searchParams',
        path: '/errors/sync-io-after-runtime-api/search-params?foo=bar',
      },
      {
        description: 'when sync IO is used after awaiting a private cache',
        path: '/errors/sync-io-after-runtime-api/private-cache',
      },
      {
        description:
          'when sync IO is used after awaiting a quickly-expiring public cache',
        path: '/errors/sync-io-after-runtime-api/quickly-expiring-public-cache',
      },
    ])(
      'aborts the prerender without logging an error $description',
      async ({ path }) => {
        
        
        
        

        

        let page: Playwright.Page
        const browser = await next.browser('/errors', {
          beforePageLoad(p: Playwright.Page) {
            page = p
          },
        })
        const act = createRouterAct(page)

        const STATIC_CONTENT = 'This page performs sync IO after'

        
        await act(async () => {
          const linkToggle = await browser.elementByCss(
            `input[data-prefetch="runtime"][data-link-accordion="${path}"]`
          )
          await linkToggle.click()
        }, [
          
          {
            includes: STATIC_CONTENT,
          },
          
          
          {
            includes: 'Timestamp',
            block: 'reject',
          },
        ])

        if (!isNextDeploy) {
          expect(getCliOutput()).not.toMatch(`Date.now()`)
        }

        
        await act(async () => {
          await act(
            async () => {
              await browser.elementByCss(`a[href="${path}"]`).click()
            },
            {
              
              includes: 'Timestamp',
              block: true,
            }
          )
          
          
          expect(await browser.elementsByCss('#timestamp')).toHaveLength(0)
          expect(await browser.elementById('intro').text()).toInclude(
            STATIC_CONTENT
          )
        })

        
        expect(await browser.elementById('intro').text()).toInclude(
          STATIC_CONTENT
        )
        expect(await browser.elementById('timestamp').text()).toMatch(
          /Timestamp: \d+/
        )
      }
    )

    it('should trigger error boundaries for errors that occurred in runtime-prefetched content', async () => {
      
      

      let page: Playwright.Page
      const browser = await next.browser('/errors', {
        beforePageLoad(p: Playwright.Page) {
          page = p
        },
      })
      const act = createRouterAct(page)

      const STATIC_CONTENT = 'This page errors after a cookies call'

      
      await act(async () => {
        const linkToggle = await browser.elementByCss(
          `input[data-prefetch="runtime"][data-link-accordion="/errors/error-after-cookies"]`
        )
        await linkToggle.click()
      }, [
        
        {
          includes: STATIC_CONTENT,
        },
      ])

      if (!isNextDeploy) {
        expect(getCliOutput()).toContain('Error: Kaboom')
      }

      
      
      await act(async () => {
        await browser
          .elementByCss(`a[href="/errors/error-after-cookies"]`)
          .click()
      }, 'no-requests')

      
      expect(await browser.elementById('intro').text()).toInclude(
        STATIC_CONTENT
      )
      expect(await browser.elementById('error-boundary').text()).toInclude(
        'Error boundary: An error occurred in the Server Components render'
      )
    })
  })
})

function defer(callback: () => Promise<void>) {
  return {
    [Symbol.asyncDispose]: callback,
  }
}
