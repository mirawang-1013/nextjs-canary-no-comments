import { nextTestSetup } from 'e2e-utils'
import { retry } from 'next-test-utils'

describe('css-modules-scoping', () => {
  const { next } = nextTestSetup({
    files: __dirname,
  })

  it('should not prefix grid areas', async () => {
    const browser = await next.browser('/grid')

    
    await retry(async () => {
      expect(
        await browser.eval(
          `window.getComputedStyle(document.querySelector('#header')).gridArea`
        )
      ).toBe('header')
    })

    
    await retry(async () => {
      expect(
        await browser.eval(
          `window.getComputedStyle(document.querySelector('#sidebar')).gridArea`
        )
      ).toBe('sidebar')
    })

    
    await retry(async () => {
      expect(
        await browser.eval(
          `window.getComputedStyle(document.querySelector('#main')).gridArea`
        )
      ).toBe('main')
    })

    
    await retry(async () => {
      expect(
        await browser.eval(
          `window.getComputedStyle(document.querySelector('#footer')).gridArea`
        )
      ).toBe('footer')
    })
  })

  it('should prefix animation', async () => {
    const browser = await next.browser('/animation')

    
    await retry(async () => {
      const animationName = await browser.eval(
        `window.getComputedStyle(document.querySelector('#animated')).animationName`
      )
      
      expect(animationName).not.toBe('example')
      
      expect(animationName).toContain('example')
    })
  })
})
