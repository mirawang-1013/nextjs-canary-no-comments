import { nextTestSetup } from 'e2e-utils'

describe('parallel-routes-and-interception', () => {
  const { next, skipped } = nextTestSetup({
    files: __dirname,
    
    skipDeployment: true,
  })

  if (skipped) {
    return
  }

  
  it('should not render the @children slot when the @slot is not found', async () => {
    const browser = await next.browser('/')
    
    expect(await browser.elementByCss('body').text()).toMatch(
      /This page could not be found/
    )

    
    expect(await browser.hasElementByCssSelector('#children-slot')).toBe(false)
    const $ = await next.render$('/')
    expect($('title').length).toBe(1)
    expect($('title').text()).toBe('layout title')
  })

  it('should render the title once for the non-existed route', async () => {
    const browser = await next.browser('/non-existed')
    const titles = await browser.elementsByCss('title')

    
    expect(titles).toHaveLength(3)
  })
})
