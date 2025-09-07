import { nextTestSetup } from 'e2e-utils'
import { retry } from 'next-test-utils'

describe('dynamic-interception-route-revalidate', () => {
  const { next } = nextTestSetup({
    files: __dirname,
  })

  it('should refresh the dynamic intercepted route when the interception route is revalidated', async () => {
    const browser = await next.browser('/en')

    
    await browser.elementByCss("[href='/en/photos/1/view']").click()

    
    await browser.waitForElementByCss('#intercepted-page')

    expect(await browser.elementByCss('h2').text()).toBe('Photo Id: 1')

    
    await browser.elementByCss('button').click()

    
    await browser.waitForElementByCss('#loading')

    
    await retry(async () => {
      const result = await browser.elementByCss('#result').text()
      expect(result).toMatch(/^Result: 0(\.\d+)?$/)
    })

    
    expect(await browser.hasElementByCssSelector('#intercepted-page')).toBe(
      true
    )

    
    await browser.refresh()

    expect(await browser.hasElementByCssSelector('#intercepted-page')).toBe(
      false
    )
    expect(await browser.hasElementByCssSelector('#full-page')).toBe(true)
  })
})
