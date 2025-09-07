import { nextTestSetup } from 'e2e-utils'
import { expectedParams as expected } from './expected'

describe('ppr-middleware-rewrite-force-dynamic-generate-static-params', () => {
  const { next } = nextTestSetup({
    files: __dirname,
  })

  const expectedParams = JSON.stringify(expected)

  it('should have correct dynamic params', async () => {
    
    const browser = await next.browser('/')
    expect(await browser.elementByCss('a').text()).toBe('Go to /1/2')

    
    await browser.elementByCss('a').click()

    
    expect(await browser.elementByCss('p').text()).toBe(expectedParams)

    
    await browser.refresh()
    expect(await browser.elementByCss('p').text()).toBe(expectedParams)
  })
})
