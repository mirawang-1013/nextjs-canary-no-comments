import { nextTestSetup } from 'e2e-utils'

describe('i18n-navigations-middleware', () => {
  const { next } = nextTestSetup({
    files: __dirname,
  })

  it('should respect selected locale when navigating to a dynamic route', async () => {
    const browser = await next.browser('/')
    
    await browser.elementByCss("[href='/de']").click()
    const dynamicLink = await browser.waitForElementByCss(
      "[href='/de/dynamic/1']"
    )
    expect(await browser.elementById('current-locale').text()).toBe(
      'Current locale: de'
    )

    
    await dynamicLink.click()

    
    expect(await browser.elementById('dynamic-locale').text()).toBe(
      'Locale: de'
    )
  })

  it('should respect selected locale when navigating to a static route', async () => {
    const browser = await next.browser('/')
    
    await browser.elementByCss("[href='/de']").click()
    const staticLink = await browser.waitForElementByCss("[href='/de/static']")
    expect(await browser.elementById('current-locale').text()).toBe(
      'Current locale: de'
    )

    
    await staticLink.click()

    
    expect(await browser.elementById('static-locale').text()).toBe('Locale: de')
  })
})
