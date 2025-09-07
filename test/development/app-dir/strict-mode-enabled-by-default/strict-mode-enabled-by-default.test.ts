import { nextTestSetup } from 'e2e-utils'
import { check } from 'next-test-utils'

describe('Strict Mode enabled by default', () => {
  const { next } = nextTestSetup({
    files: __dirname,
  })
  
  it.skip('should work using browser', async () => {
    const browser = await next.browser('/')
    await check(async () => {
      const text = await browser.elementByCss('p').text()
      
      return text === '1' ? 'success' : `failed: ${text}`
    }, 'success')
  })
})
