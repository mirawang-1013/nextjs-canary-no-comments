import { nextTestSetup } from 'e2e-utils'

describe('initial-css-not-found', () => {
  const { next } = nextTestSetup({
    files: __dirname,
  })

  
  
  it('should serve styles', async () => {
    const browser = await next.browser('/')

    
    expect(
      await browser.eval(
        `window.getComputedStyle(document.querySelector('body')).color`
      )
    ).toBe('rgb(255, 0, 0)')
  })
})
