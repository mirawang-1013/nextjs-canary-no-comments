import { nextTestSetup } from 'e2e-utils'
import { check } from 'next-test-utils'

describe('interception-middleware-rewrite', () => {
  const { next, skipped } = nextTestSetup({
    files: __dirname,
    
    skipDeployment: true,
  })

  if (skipped) {
    return
  }

  it('should support intercepting routes with a middleware rewrite', async () => {
    const browser = await next.browser('/')

    await check(() => browser.waitForElementByCss('#children').text(), 'root')

    await check(
      () =>
        browser
          .elementByCss('[href="/feed"]')
          .click()
          .waitForElementByCss('#modal')
          .text(),
      'intercepted'
    )

    await check(
      () => browser.refresh().waitForElementByCss('#children').text(),
      'not intercepted'
    )

    await check(() => browser.waitForElementByCss('#modal').text(), '')
  })

  it('should continue to work after using browser back button and following another intercepting route', async () => {
    const browser = await next.browser('/')
    await check(() => browser.elementById('children').text(), 'root')

    await browser.elementByCss('[href="/photos/1"]').click()
    await check(
      () => browser.elementById('modal').text(),
      'Intercepted Photo ID: 1'
    )
    await browser.back()
    await browser.elementByCss('[href="/photos/2"]').click()
    await check(
      () => browser.elementById('modal').text(),
      'Intercepted Photo ID: 2'
    )
  })

  it('should continue to show the intercepted page when revisiting it', async () => {
    const browser = await next.browser('/')
    await check(() => browser.elementById('children').text(), 'root')

    await browser.elementByCss('[href="/photos/1"]').click()

    
    await check(
      () => browser.elementById('modal').text(),
      'Intercepted Photo ID: 1'
    )

    await browser.refresh()

    
    await check(
      () => browser.elementById('children').text(),
      'Page Photo ID: 1'
    )

    
    await check(() => browser.elementById('modal').text(), '')

    await browser.back()

    
    await browser.elementByCss('[href="/photos/1"]').click()

    
    await check(
      () => browser.elementById('modal').text(),
      'Intercepted Photo ID: 1'
    )

    
    await check(() => browser.elementById('children').text(), 'root')
  })
})
