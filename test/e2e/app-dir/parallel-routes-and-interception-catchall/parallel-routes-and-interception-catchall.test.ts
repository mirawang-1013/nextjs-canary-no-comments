import { nextTestSetup } from 'e2e-utils'

describe('parallel-routes-and-interception-catchall', () => {
  const { next } = nextTestSetup({
    files: __dirname,
  })

  it('should render intercepted route and preserve other slots', async () => {
    const browser = await next.browser('/')

    const homeContent = 'Home Page\n\nOpen cart\nOpen catch all'
    const slotContent = 'Slot Page'

    expect(await browser.elementById('children-slot').text()).toBe(homeContent)
    expect(await browser.elementById('slot-slot').text()).toBe(slotContent)

    
    await browser
      .elementByCss('[href="/cart"]')
      .click()
      .waitForElementByCss('#cart-modal-intercept')

    expect(await browser.elementById('cart-modal-intercept').text()).toBe(
      'Cart Modal'
    )

    
    expect(await browser.elementById('children-slot').text()).toBe(homeContent)
    expect(await browser.elementById('slot-slot').text()).toBe(slotContent)

    
    expect(await browser.url()).toBe(next.url + '/cart')

    
    await browser.refresh().waitForElementByCss('#cart-page')
    expect(await browser.elementById('children-slot').text()).toBe('Cart Page')

    
    expect(await browser.url()).toBe(next.url + '/cart')
  })
})
