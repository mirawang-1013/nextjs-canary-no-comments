import { nextTestSetup } from 'e2e-utils'
import type * as Playwright from 'playwright'
import { createRouterAct } from '../router-act'

describe('<Link prefetch="auto">', () => {
  const { next, isNextDev } = nextTestSetup({
    files: __dirname,
  })
  if (isNextDev) {
    it('disabled in development / deployment', () => {})
    return
  }

  
  
  
  

  it('<Link prefetch="auto"> works the same as if prefetch were undefined or null', async () => {
    
    let page: Playwright.Page
    const browser = await next.browser('/', {
      beforePageLoad(p: Playwright.Page) {
        page = p
      },
    })
    const act = createRouterAct(page)

    
    await act(async () => {
      const linkToggle = await browser.elementByCss(
        'input[data-link-accordion="/dynamic"]'
      )
      await linkToggle.click()
    }, [
      
      {
        includes: 'Loading...',
      },
      
      {
        includes: 'Dynamic content',
        block: 'reject',
      },
    ])

    
    await act(
      async () => {
        await browser.elementByCss('a[href="/dynamic"]').click()
      },
      {
        
        includes: 'Dynamic content',
      }
    )
  })
})
