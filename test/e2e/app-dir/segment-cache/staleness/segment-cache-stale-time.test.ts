import { nextTestSetup } from 'e2e-utils'
import type * as Playwright from 'playwright'
import { createRouterAct } from '../router-act'

describe('segment cache (staleness)', () => {
  const { next, isNextDev } = nextTestSetup({
    files: __dirname,
  })
  if (isNextDev) {
    test('disabled in development / deployment', () => {})
    return
  }

  it('entry expires when its stale time has elapsed', async () => {
    let page: Playwright.Page
    const browser = await next.browser('/', {
      beforePageLoad(p: Playwright.Page) {
        page = p
      },
    })
    const act = createRouterAct(page)

    await page.clock.install()

    
    const toggle5MinutesLink = await browser.elementByCss(
      'input[data-link-accordion="/stale-5-minutes"]'
    )
    const toggle10MinutesLink = await browser.elementByCss(
      'input[data-link-accordion="/stale-10-minutes"]'
    )
    await act(
      async () => {
        await toggle5MinutesLink.click()
        await browser.elementByCss('a[href="/stale-5-minutes"]')
      },
      {
        includes: 'Content with stale time of 5 minutes',
      }
    )
    await act(
      async () => {
        await toggle10MinutesLink.click()
        await browser.elementByCss('a[href="/stale-10-minutes"]')
      },
      {
        includes: 'Content with stale time of 10 minutes',
      }
    )

    
    await toggle5MinutesLink.click()
    await toggle10MinutesLink.click()

    
    await page.clock.fastForward(5 * 60 * 1000 + 1)

    
    await act(
      async () => {
        await toggle5MinutesLink.click()
        await browser.elementByCss('a[href="/stale-5-minutes"]')
      },
      
      
      {
        includes: 'Content with stale time of 5 minutes',
      }
    )

    await act(
      async () => {
        await toggle10MinutesLink.click()
        await browser.elementByCss('a[href="/stale-10-minutes"]')
      },
      
      
      'no-requests'
    )
  })

  it('expires runtime prefetches when their stale time has elapsed', async () => {
    let page: Playwright.Page
    const browser = await next.browser('/', {
      beforePageLoad(p: Playwright.Page) {
        page = p
      },
    })
    const act = createRouterAct(page)

    await page.clock.install()

    
    const toggle5MinutesLink = await browser.elementByCss(
      'input[data-link-accordion="/runtime-stale-5-minutes"]'
    )
    const toggle10MinutesLink = await browser.elementByCss(
      'input[data-link-accordion="/runtime-stale-10-minutes"]'
    )
    await act(
      async () => {
        await toggle5MinutesLink.click()
        await browser.elementByCss('a[href="/runtime-stale-5-minutes"]')
      },
      {
        includes: 'Content with stale time of 5 minutes',
      }
    )
    await act(
      async () => {
        await toggle10MinutesLink.click()
        await browser.elementByCss('a[href="/runtime-stale-10-minutes"]')
      },
      {
        includes: 'Content with stale time of 10 minutes',
      }
    )

    
    await toggle5MinutesLink.click()
    await toggle10MinutesLink.click()

    
    await page.clock.fastForward(5 * 60 * 1000 + 1)

    
    await act(
      async () => {
        await toggle5MinutesLink.click()
        await browser.elementByCss('a[href="/runtime-stale-5-minutes"]')
      },
      
      
      {
        includes: 'Content with stale time of 5 minutes',
      }
    )

    await act(
      async () => {
        await toggle10MinutesLink.click()
        await browser.elementByCss('a[href="/runtime-stale-10-minutes"]')
      },
      
      
      'no-requests'
    )
  })

  it('reuses dynamic data up to the staleTimes.dynamic threshold', async () => {
    let page: Playwright.Page
    const startDate = Date.now()

    const browser = await next.browser('/', {
      async beforePageLoad(p: Playwright.Page) {
        page = p
        await page.clock.install()
        await page.clock.setFixedTime(startDate)
      },
    })

    const act = createRouterAct(page)

    
    await act(
      async () => {
        const toggle = await browser.elementByCss(
          'input[data-link-accordion="/dynamic"]'
        )
        await toggle.click()
        const link = await browser.elementByCss('a[href="/dynamic"]')
        await link.click()
      },
      {
        includes: 'Dynamic content',
      }
    )
    expect(await browser.elementById('dynamic-content').text()).toBe(
      'Dynamic content'
    )

    await browser.back()

    
    
    
    await page.clock.setFixedTime(startDate + 29 * 1000)

    await act(async () => {
      const toggle = await browser.elementByCss(
        'input[data-link-accordion="/dynamic"]'
      )
      await toggle.click()
      const link = await browser.elementByCss('a[href="/dynamic"]')
      await link.click()
      
      expect(await browser.elementById('dynamic-content').text()).toBe(
        'Dynamic content'
      )
    }, 'no-requests')

    await browser.back()

    
    
    await page.clock.setFixedTime(startDate + 30 * 1000)

    await act(
      async () => {
        const toggle = await browser.elementByCss(
          'input[data-link-accordion="/dynamic"]'
        )
        await toggle.click()
        const link = await browser.elementByCss('a[href="/dynamic"]')
        await link.click()
      },
      { includes: 'Dynamic content' }
    )
    expect(await browser.elementById('dynamic-content').text()).toBe(
      'Dynamic content'
    )
  })

  it('caches omitted from the prerender should not affect when the prefetch is expired', async () => {
    let page: Playwright.Page
    const browser = await next.browser('/', {
      beforePageLoad(p: Playwright.Page) {
        page = p
      },
    })
    const act = createRouterAct(page)

    await page.clock.install()

    
    await act(
      async () => {
        await browser
          .elementByCss('input[data-link-accordion="/seconds"]')
          .click()
        await browser.elementByCss('a[href="/seconds"]')
      },
      {
        
        includes: 'Short-lived cached content',
        block: 'reject',
      }
    )

    
    await browser.elementByCss('input[data-link-accordion="/seconds"]').click()

    
    
    const timeStep = 30 * 1000 + 1
    await page.clock.fastForward(timeStep)

    
    
    
    await act(async () => {
      await browser
        .elementByCss('input[data-link-accordion="/seconds"]')
        .click()
      await browser.elementByCss('a[href="/seconds"]')
    }, 'no-requests')

    
    await browser.elementByCss('input[data-link-accordion="/seconds"]').click()

    
    
    
    await page.clock.fastForward(5 * 60 * 1000 + 1 - timeStep)

    
    
    
    await act(
      async () => {
        await browser
          .elementByCss('input[data-link-accordion="/seconds"]')
          .click()
        await browser.elementByCss('a[href="/seconds"]')
      },
      {
        includes: 'Short-lived cached content',
        block: 'reject',
      }
    )
  })
})
