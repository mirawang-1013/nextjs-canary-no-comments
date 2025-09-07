import { nextTestSetup } from 'e2e-utils'
import { check } from 'next-test-utils'

describe('parallel-routes-use-selected-layout-segment', () => {
  const { next } = nextTestSetup({
    files: __dirname,
  })

  it('hard nav to router page and soft nav around other router pages', async () => {
    const browser = await next.browser('/')
    await check(() => browser.elementById('navSegment').text(), /^$/)
    await check(() => browser.elementById('authSegment').text(), /^$/)
    await check(() => browser.elementById('routeSegment').text(), /^$/)

    await browser.elementByCss('[href="/foo"]').click()
    await check(() => browser.elementById('navSegment').text(), /^$/)
    await check(() => browser.elementById('authSegment').text(), /^$/)
    await check(() => browser.elementById('routeSegment').text(), /foo/)
  })

  it('hard nav to router page and soft nav to parallel routes', async () => {
    const browser = await next.browser('/')
    await check(() => browser.elementById('navSegment').text(), /^$/)
    await check(() => browser.elementById('authSegment').text(), /^$/)
    await check(() => browser.elementById('routeSegment').text(), /^$/)

    
    await browser.elementByCss('[href="/login"]').click()
    await check(() => browser.elementById('navSegment').text(), /login/)
    await check(() => browser.elementById('authSegment').text(), /login/)
    await check(() => browser.elementById('routeSegment').text(), /^$/)

    
    await browser.elementByCss('[href="/reset"]').click()
    await check(() => browser.elementById('navSegment').text(), /login/)
    await check(() => browser.elementById('authSegment').text(), /reset/)
    await check(() => browser.elementById('routeSegment').text(), /^$/)

    
    await browser.elementByCss('[href="/reset/withEmail"]').click()
    await check(() => browser.elementById('navSegment').text(), /login/)
    await check(() => browser.elementById('authSegment').text(), /withEmail/)
    await check(() => browser.elementById('routeSegment').text(), /^$/)
  })

  it('hard nav to router page and soft nav to parallel route and soft nav back to another router page', async () => {
    const browser = await next.browser('/')
    await check(() => browser.elementById('navSegment').text(), /^$/)
    await check(() => browser.elementById('authSegment').text(), /^$/)
    await check(() => browser.elementById('routeSegment').text(), /^$/)

    
    await browser.elementByCss('[href="/reset"]').click()
    await check(() => browser.elementById('navSegment').text(), /^$/)
    await check(() => browser.elementById('authSegment').text(), /reset/)
    await check(() => browser.elementById('routeSegment').text(), /^$/)

    
    await browser.elementByCss('[href="/foo"]').click()
    await check(() => browser.elementById('navSegment').text(), /^$/)
    await check(() => browser.elementById('authSegment').text(), /reset/)
    await check(() => browser.elementById('routeSegment').text(), /foo/)
  })

  it('hard nav to parallel route', async () => {
    const browser = await next.browser('/reset/withMobile')
    await check(() => browser.elementById('navSegment').text(), /^$/)
    await check(() => browser.elementById('authSegment').text(), /withMobile/)

    
    await check(() => browser.elementById('routeSegment').text(), /^$/)
  })
})
