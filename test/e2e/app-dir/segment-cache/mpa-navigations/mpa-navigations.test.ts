import { nextTestSetup } from 'e2e-utils'
import { retry } from 'next-test-utils'

describe('segment cache (MPA navigations)', () => {
  const { next, isNextDev } = nextTestSetup({
    files: __dirname,
  })
  if (isNextDev) {
    test('ppr is disabled', () => {})
    return
  }

  type ElementWithExpando = Element & { __expando?: boolean }

  it('triggers MPA navigation when navigating to a different root layout', async () => {
    const browser = await next.browser('/')

    
    
    const html = await browser.elementByCss('html')

    await html.evaluate((el) => ((el as ElementWithExpando).__expando = true))

    
    const link = await browser.elementByCss(`a[href="/foo"]`)
    await link.click()

    
    await retry(async () => {
      const htmlAfterNav = await browser.elementByCss('html')
      expect(
        await htmlAfterNav.evaluate(
          (el) => (el as ElementWithExpando).__expando
        )
      ).toBe(undefined)
    })
  })

  it(
    'triggers MPA navigation when navigating to a different root layout, ' +
      'during a navigation where a root param also changed',
    async () => {
      
      
      
      
      
      const browser = await next.browser('/foo')

      
      
      const html = await browser.elementByCss('html')
      await html.evaluate((el) => ((el as ElementWithExpando).__expando = true))

      
      const link = await browser.elementByCss(`a[href="/bar/inner"]`)
      await link.click()

      
      await retry(async () => {
        const htmlAfterNav = await browser.elementByCss('html')
        expect(
          await htmlAfterNav.evaluate(
            (el) => (el as ElementWithExpando).__expando
          )
        ).toBe(undefined)
      })
    }
  )
})
