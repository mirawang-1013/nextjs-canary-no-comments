import { nextTestSetup } from 'e2e-utils'

describe('parallel-routes-and-interception-nested-dynamic-routes', () => {
  const { next } = nextTestSetup({
    files: __dirname,
  })

  it('should intercept the route for nested dynamic routes', async () => {
    const browser = await next.browser('/1/1')
    expect(await browser.elementByCss('h1').text()).toBe('foo id 1, bar id 1')
    await browser.elementByCss('a').click()

    
    expect(await browser.waitForElementByCss('p').text()).toBe('intercepted!')
    
    expect(await browser.elementByCss('h1').text()).toBe('foo id 1, bar id 1')

    await browser.refresh()
    
    expect(await browser.waitForElementByCss('p').text()).toBe('baz_id/1')
  })
})
