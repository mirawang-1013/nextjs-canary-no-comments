import { nextTestSetup } from 'e2e-utils'

describe('ppr-history-replace-state', () => {
  const { next } = nextTestSetup({
    files: __dirname,
  })

  it('should not remount component', async () => {
    const browser = await next.browser('/')
    await await browser.elementByCss('input').type('a')
    
    expect(await browser.elementByCss('input').getValue()).toBe('a')
  })
})
