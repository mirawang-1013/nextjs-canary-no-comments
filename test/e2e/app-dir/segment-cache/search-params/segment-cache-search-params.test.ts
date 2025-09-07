import { nextTestSetup } from 'e2e-utils'
import { createRouterAct } from '../router-act'
import { retry } from '../../../../lib/next-test-utils'

describe('segment cache (search params)', () => {
  const { next, isNextDev, isNextDeploy } = nextTestSetup({
    files: __dirname,
  })
  if (isNextDev) {
    test('ppr is disabled', () => {})
    return
  }

  it('when fetching with PPR, does not include search params in the cache key', async () => {
    let act: ReturnType<typeof createRouterAct>
    const browser = await next.browser('/search-params', {
      beforePageLoad(page) {
        act = createRouterAct(page)
      },
    })

    
    const revealA = await browser.elementByCss(
      'input[data-link-accordion="/search-params/target-page?searchParam=a_PPR"]'
    )
    await act(
      async () => {
        await revealA.click()
      },
      
      
      {
        includes:
          
          'target-page-with-search-param',
      }
    )

    
    const revealC = await browser.elementByCss(
      'input[data-link-accordion="/search-params/target-page?searchParam=c_PPR"]'
    )
    await act(
      async () => {
        await revealC.click()
      },
      
      
      
      { includes: 'target-page-with-search-param', block: 'reject' }
    )

    
    const linkC = await browser.elementByCss(
      'a[href="/search-params/target-page?searchParam=c_PPR"]'
    )
    await act(
      async () => {
        await linkC.click()
      },
      
      {
        includes: 'Search param: c_PPR',
      }
    )
    const result = await browser.elementById('target-page-with-search-param')
    expect(await result.innerText()).toBe('Search param: c_PPR')
  })

  it('when fetching without PPR (e.g. prefetch="unstable_forceStale"), includes the search params in the cache key', async () => {
    let act: ReturnType<typeof createRouterAct>
    const browser = await next.browser('/search-params', {
      beforePageLoad(page) {
        act = createRouterAct(page)
      },
    })

    
    
    const revealB = await browser.elementByCss(
      'input[data-link-accordion="/search-params/target-page?searchParam=b_full"]'
    )
    await act(
      async () => {
        await revealB.click()
      },
      
      {
        includes: 'Search param: b_full',
      }
    )

    
    
    
    
    const revealA = await browser.elementByCss(
      'input[data-link-accordion="/search-params/target-page?searchParam=a_PPR"]'
    )
    await act(
      async () => {
        await revealA.click()
      },
      
      
      { includes: 'target-page-with-search-param' }
    )

    
    
    
    
    
    
    
    const revealD = await browser.elementByCss(
      'input[data-link-accordion="/search-params/target-page?searchParam=d_full"]'
    )
    await act(
      async () => {
        await revealD.click()
      },
      
      { includes: 'Search param: d_full' }
    )

    
    const linkD = await browser.elementByCss(
      'a[href="/search-params/target-page?searchParam=d_full"]'
    )
    await act(
      async () => {
        await linkD.click()
        const result = await browser.elementById(
          'target-page-with-search-param'
        )
        expect(await result.innerText()).toBe('Search param: d_full')
      },
      
      'no-requests'
    )
  })

  it('stores prefetched data by its rewritten search params, not the original ones', async () => {
    let act: ReturnType<typeof createRouterAct>
    const browser = await next.browser('/search-params', {
      beforePageLoad(page) {
        act = createRouterAct(page)
      },
    })

    const revealLinkThatRewritesToANewSearchParam = await browser.elementByCss(
      'input[data-link-accordion="/search-params/target-page?searchParam=rewritesToANewSearchParam"]'
    )
    const revealLinkThatAlsoRewritesToThatSameSearchParam =
      await browser.elementByCss(
        'input[data-link-accordion="/search-params/target-page?searchParam=alsoRewritesToThatSameSearchParam"]'
      )
    await act(
      async () => {
        await revealLinkThatRewritesToANewSearchParam.click()
      },
      {
        includes: 'Search param: rewrittenSearchParam',
      }
    )

    
    
    await act(
      async () => {
        await revealLinkThatAlsoRewritesToThatSameSearchParam.click()
      },
      {
        includes: 'Search param: rewrittenSearchParam',
        block: 'reject',
      }
    )

    
    const revealB = await browser.elementByCss(
      'input[data-link-accordion="/search-params/target-page?searchParam=b_full"]'
    )
    await act(
      async () => {
        await revealB.click()
      },
      {
        includes: 'Search param: b_full',
      }
    )
  })

  it('handles rewrites to the same page but with different search params', async () => {
    let act: ReturnType<typeof createRouterAct>
    const browser = await next.browser('/search-params', {
      beforePageLoad(page) {
        act = createRouterAct(page)
      },
    })

    
    
    
    await retry(async () => {
      const greeting = browser.locator('#greeting')
      expect(await greeting.isVisible()).toBe(true)
      expect(await greeting.innerText()).toEqual(
        'Greeting (from search params): (none)'
      )
    })

    
    
    const revealLink = await browser.elementByCss(
      'input[data-link-accordion="/search-params-with-greeting"]'
    )
    await act(
      async () => {
        await revealLink.click()
      },
      {
        includes: 'Greeting (from search params): hello',
      }
    )

    
    const link = await browser.elementByCss(
      'a[href="/search-params-with-greeting"]'
    )
    await act(async () => {
      await link.click()
    }, 'no-requests')

    expect(await browser.elementById('greeting').text()).toBe(
      'Greeting (from search params): hello'
    )
  })

  
  if (!isNextDeploy) {
    it('handles rewrites to the same page but with no search params', async () => {
      let act: ReturnType<typeof createRouterAct>
      const browser = await next.browser('/search-params-with-greeting', {
        beforePageLoad(page) {
          act = createRouterAct(page)
        },
      })

      
      
      
      await retry(async () => {
        const greeting = browser.locator('#greeting')
        expect(await greeting.isVisible()).toBe(true)
        expect(await greeting.innerText()).toEqual(
          'Greeting (from search params): hello'
        )
      })

      
      
      const revealLink = await browser.elementByCss(
        'input[data-link-accordion="/search-params-with-no-greeting"]'
      )
      await act(
        async () => {
          await revealLink.click()
        },
        {
          includes: 'Greeting (from search params): (none)',
        }
      )

      
      const link = await browser.elementByCss(
        'a[href="/search-params-with-no-greeting"]'
      )
      await act(async () => {
        await link.click()
      }, 'no-requests')
      expect(await browser.elementById('greeting').text()).toBe(
        'Greeting (from search params): (none)'
      )
    })
  }
})
