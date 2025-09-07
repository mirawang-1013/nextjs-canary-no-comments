import { nextTestSetup } from 'e2e-utils'
import { retry } from 'next-test-utils'

describe('parallel-routes-layouts', () => {
  const { next } = nextTestSetup({
    files: __dirname,
  })

  it('should properly render layouts for multiple slots', async () => {
    const browser = await next.browser('/nested')

    let layouts = await getLayoutHeadings(browser)
    expect(layouts).toHaveLength(4)
    expect(layouts).toEqual(
      expect.arrayContaining([
        'Root Layout',
        'Nested Layout',
        '@foo Layout',
        '@bar Layout',
      ])
    )

    
    expect(await browser.elementById('nested-children').text()).toBe(
      'Hello from Nested'
    )

    
    expect(await browser.elementById('foo-children').text()).toBe('Foo Slot')
    expect(await browser.elementById('bar-children').text()).toBe('Bar Slot')

    
    await browser.elementByCss('[href="/nested/subroute"]').click()
    await retry(async () => {
      
      expect(await browser.elementById('bar-children').text()).toBe('Subroute')

      
      layouts = await getLayoutHeadings(browser)
      expect(layouts).toEqual(
        expect.arrayContaining([
          'Root Layout',
          'Nested Layout',
          '@foo Layout',
          '@bar Layout',
        ])
      )

      expect(await browser.elementById('foo-children').text()).toBe('Foo Slot')

      expect(await browser.elementById('nested-children').text()).toBe(
        'Hello from Nested'
      )
    })

    
    await browser.refresh()

    layouts = await getLayoutHeadings(browser)

    
    expect(layouts).toHaveLength(3)
    expect(layouts).toEqual(
      expect.arrayContaining(['Root Layout', 'Nested Layout', '@bar Layout'])
    )

    
    expect(await browser.elementById('nested-children').text()).toBe(
      'default page'
    )
    expect(await browser.elementById('foo-slot').text()).toBe('@foo default')
  })
})

async function getLayoutHeadings(browser): Promise<string[]> {
  const elements = await browser.elementsByCss('h1')
  return Promise.all(elements.map(async (el) => await el.innerText()))
}
