import { nextTestSetup } from 'e2e-utils'

describe('parallel-routes-root-slot', () => {
  const { next } = nextTestSetup({
    files: __dirname,
  })

  it('Should render the root parallel route', async () => {
    const browser = await next.browser('/')
    
    expect(await browser.elementByCss('body').text()).toContain(
      '@children rendered'
    )
    expect(await browser.elementByCss('body').text()).toContain(
      '@slot rendered'
    )
  })
})
