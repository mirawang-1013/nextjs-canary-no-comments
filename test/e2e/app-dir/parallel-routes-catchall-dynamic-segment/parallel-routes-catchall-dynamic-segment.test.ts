import { nextTestSetup } from 'e2e-utils'

describe('parallel-routes-catchall-dynamic-segment', () => {
  const { next } = nextTestSetup({
    files: __dirname,
  })

  it('should match default and dynamic segment paths before catch-all', async () => {
    let browser = await next.browser('/en/nested')

    
    
    expect(await browser.elementById('children').text()).toBe(
      '/[locale]/[[...catchAll]]/page.tsx'
    )

    browser = await next.browser('/en/nested/foo/bar')

    
    expect(await browser.elementById('nested-children').text()).toBe(
      '/[locale]/nested/[foo]/[bar]/default.tsx'
    )

    
    expect(await browser.elementById('slot0').text()).toBe(
      '/[locale]/nested/[foo]/[bar]/@slot0/page.tsx'
    )

    
    expect(await browser.elementById('slot1').text()).toBe(
      '/[locale]/nested/[foo]/[bar]/@slot1/page.tsx'
    )

    
    expect(await browser.elementById('slot2').text()).toBe(
      '/[locale]/nested/[foo]/[bar]/@slot2/default.tsx'
    )

    browser = await next.browser('/en/nested/foo/bar/baz')

    
    
    expect(await browser.elementById('nested-children').text()).toBe(
      '/[locale]/nested/[foo]/[bar]/default.tsx'
    )

    
    expect(await browser.elementById('slot0').text()).toBe(
      '/[locale]/nested/[foo]/[bar]/@slot0/[baz]/page.tsx'
    )

    
    expect(await browser.elementById('slot1').text()).toBe(
      '/[locale]/nested/[foo]/[bar]/@slot1/[baz]/page.tsx'
    )

    
    expect(await browser.elementById('slot2').text()).toBe(
      '/[locale]/nested/[foo]/[bar]/@slot2/default.tsx'
    )

    browser = await next.browser('/en/nested/foo/bar/baz/qux')

    
    
    expect(await browser.elementById('nested-children').text()).toBe(
      '/[locale]/nested/[foo]/[bar]/default.tsx'
    )

    
    expect(await browser.elementById('slot0').text()).toBe(
      '/[locale]/nested/[foo]/[bar]/@slot0/default.tsx'
    )

    
    expect(await browser.elementById('slot1').text()).toBe(
      '/[locale]/nested/[foo]/[bar]/@slot1/[baz]/[qux]/page.tsx'
    )

    
    expect(await browser.elementById('slot2').text()).toBe(
      '/[locale]/nested/[foo]/[bar]/@slot2/default.tsx'
    )
  })
})
