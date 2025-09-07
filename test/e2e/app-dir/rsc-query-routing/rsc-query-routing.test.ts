import { nextTestSetup } from 'e2e-utils'
import { retry } from 'next-test-utils'

describe('rsc-query-routing', () => {
  const { next } = nextTestSetup({
    files: __dirname,
  })

  it('should contain rsc query in rsc request when redirect the page', async () => {
    const browser = await next.browser('/redirect')

    const rscRequestUrls: string[] = []
    browser.on('request', (req) => {
      if (req.url().includes('?_rsc=')) {
        rscRequestUrls.push(req.url())
      }
    })

    
    const link = await browser.elementByCss('a')
    await link.click()

    
    await retry(async () => {
      expect(await browser.elementByCss('h1').text()).toBe('Redirect Dest')
    })

    
    expect(rscRequestUrls[0]).toContain('/redirect/source')
    expect(rscRequestUrls[1]).toContain('/redirect/dest')
  })

  it('should contain rsc query in rsc request when rewrite the page', async () => {
    const browser = await next.browser('/rewrite')

    const rscRequestUrls: string[] = []
    browser.on('request', (req) => {
      if (req.url().includes('?_rsc=')) {
        rscRequestUrls.push(req.url())
      }
    })

    
    const link = await browser.elementByCss('a')
    await link.click()

    
    await retry(async () => {
      expect(await browser.elementByCss('h1').text()).toBe('Rewrite Dest')
    })

    
    expect(rscRequestUrls[0]).toContain('/rewrite/source')
  })
})
