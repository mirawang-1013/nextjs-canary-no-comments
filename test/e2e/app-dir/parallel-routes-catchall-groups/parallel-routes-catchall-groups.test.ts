import { nextTestSetup } from 'e2e-utils'
import { check } from 'next-test-utils'

describe('parallel-routes-catchall-groups', () => {
  const { next } = nextTestSetup({
    files: __dirname,
  })

  it('should work without throwing any errors about conflicting paths', async () => {
    const browser = await next.browser('/')

    await check(() => browser.elementByCss('body').text(), /Home/)
    await browser.elementByCss('[href="/foo"]').click()
    
    await check(() => browser.elementByCss('body').text(), /Foo Page/)
    await browser.back()

    
    
    await browser.elementByCss('[href="/bar"]').click()
    await check(() => browser.elementByCss('body').text(), /Catcher/)
  })
})
