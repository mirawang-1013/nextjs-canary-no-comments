import { nextTestSetup } from 'e2e-utils'

describe('parallel-routes-catchall-slotted-non-catchalls', () => {
  const { next } = nextTestSetup({
    files: __dirname,
  })

  it('should match default and dynamic segment paths before catch-all', async () => {
    let browser = await next.browser('/en/catchall/page')

    
    expect(await browser.elementById('children').text()).toBe(
      '/[locale]/[[...catchAll]]/page.tsx'
    )

    browser = await next.browser('/en/nested')

    
    expect(await browser.elementById('nested-children').text()).toBe(
      '/[locale]/nested/page.tsx'
    )

    
    expect(await browser.elementById('slot0').text()).toBe(
      '/[locale]/nested/@slot0/default.tsx'
    )

    
    expect(await browser.elementById('slot1').text()).toBe(
      '/[locale]/nested/@slot1/default.tsx'
    )

    browser = await next.browser('/en/nested/foo')

    
    expect(await browser.elementById('nested-children').text()).toBe(
      '/[locale]/nested/default.tsx'
    )

    
    expect(await browser.elementById('slot0').text()).toBe(
      '/[locale]/nested/@slot0/foo/page.tsx'
    )

    
    expect(await browser.elementById('slot1').text()).toBe(
      '/[locale]/nested/@slot1/default.tsx'
    )

    browser = await next.browser('/en/nested/bar')

    
    expect(await browser.elementById('nested-children').text()).toBe(
      '/[locale]/nested/default.tsx'
    )

    
    expect(await browser.elementById('slot0').text()).toBe(
      '/[locale]/nested/@slot0/bar/page.tsx'
    )

    
    expect(await browser.elementById('slot1').text()).toBe(
      '/[locale]/nested/@slot1/default.tsx'
    )

    browser = await next.browser('/en/nested/baz')

    
    expect(await browser.elementById('nested-children').text()).toBe(
      '/[locale]/nested/default.tsx'
    )

    
    expect(await browser.elementById('slot0').text()).toBe(
      '/[locale]/nested/@slot0/default.tsx'
    )

    
    expect(await browser.elementById('slot1').text()).toBe(
      '/[locale]/nested/@slot1/baz/page.tsx'
    )

    browser = await next.browser('/en/nested/qux')

    
    expect(await browser.elementById('children').text()).toBe(
      '/[locale]/[[...catchAll]]/page.tsx'
    )
  })
})
