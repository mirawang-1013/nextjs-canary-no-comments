import { nextTestSetup } from 'e2e-utils'

describe('parallel-routes-catchall-default', () => {
  const { next } = nextTestSetup({
    files: __dirname,
  })

  it('should match default paths before catch-all', async () => {
    let browser = await next.browser('/en/nested')

    
    
    expect(await browser.elementById('children').text()).toBe(
      '/[locale]/[[...catchAll]]/page.tsx'
    )

    browser = await next.browser('/en/nested/foo/bar')

    
    expect(await browser.elementById('nested-children').text()).toBe(
      '/[locale]/nested/[foo]/[bar]/default.tsx'
    )

    
    expect(await browser.elementById('slot').text()).toBe(
      '/[locale]/nested/[foo]/[bar]/@slot/page.tsx'
    )

    browser = await next.browser('/en/nested/foo/bar/baz')

    
    
    expect(await browser.elementById('nested-children').text()).toBe(
      '/[locale]/nested/[foo]/[bar]/default.tsx'
    )

    
    expect(await browser.elementById('slot').text()).toBe(
      '/[locale]/nested/[foo]/[bar]/@slot/[baz]/page.tsx'
    )
  })
})
