import { nextTestSetup } from 'e2e-utils'
import { check } from 'next-test-utils'

describe('route-page-manifest-bug', () => {
  const { next } = nextTestSetup({
    files: __dirname,
  })

  
  it('should work when requesting route handler after page', async () => {
    const browser = await next.browser('/')
    expect(await browser.elementByCss('#page-title').text()).toBe(
      'Page that would break'
    )
    await browser.eval('window.location.href = "/abc"')
    await check(
      () => browser.eval('document.body.textContent'),
      '{"url":"https://www.example.com"}'
    )
    await browser.refresh()
    await check(
      () => browser.eval('document.body.textContent'),
      '{"url":"https://www.example.com"}'
    )
    await browser.refresh()
    await check(
      () => browser.eval('document.body.textContent'),
      '{"url":"https://www.example.com"}'
    )
    await browser.refresh()
    await check(
      () => browser.eval('document.body.textContent'),
      '{"url":"https://www.example.com"}'
    )

    await browser.back()
    expect(await browser.waitForElementByCss('#page-title').text()).toBe(
      'Page that would break'
    )
    await browser.refresh()
    expect(await browser.waitForElementByCss('#page-title').text()).toBe(
      'Page that would break'
    )
    await browser.refresh()
    expect(await browser.waitForElementByCss('#page-title').text()).toBe(
      'Page that would break'
    )
  })
})
