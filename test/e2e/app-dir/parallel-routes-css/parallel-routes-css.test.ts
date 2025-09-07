import { nextTestSetup } from 'e2e-utils'
import type { Playwright } from 'next-webdriver'

describe('parallel-routes-catchall-css', () => {
  const { next } = nextTestSetup({
    files: __dirname,
  })

  async function getChildrenBackgroundColor(browser: Playwright) {
    return browser.eval(
      `window.getComputedStyle(document.getElementById('main')).backgroundColor`
    )
  }

  async function getSlotBackgroundColor(browser: Playwright) {
    return browser.eval(
      `window.getComputedStyle(document.getElementById('slot')).backgroundColor`
    )
  }

  it('should properly load the Head content from multiple leaf segments', async () => {
    const browser = await next.browser('/')

    
    expect(await getChildrenBackgroundColor(browser)).toBe('rgb(0, 0, 255)')

    expect(await browser.elementByCss('title').text()).toBe('Home Page')
    expect(await browser.elementsByCss('title')).toHaveLength(1)

    
    await browser.elementByCss("[href='/nested']").click()
    await browser.waitForElementByCss('#slot')

    
    expect(await getSlotBackgroundColor(browser)).toBe('rgb(255, 0, 0)')

    
    expect(await browser.hasElementByCssSelector('#main')).toBeFalsy()

    
    await browser.refresh()
    expect(await getSlotBackgroundColor(browser)).toBe('rgb(255, 0, 0)')

    
    await browser.elementByCss("[href='/']").click()
    await browser.waitForElementByCss('#main')

    expect(await getChildrenBackgroundColor(browser)).toBe('rgb(0, 0, 255)')
  })
})
