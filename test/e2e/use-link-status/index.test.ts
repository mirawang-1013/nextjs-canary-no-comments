import { nextTestSetup } from 'e2e-utils'
import { retry, waitFor } from 'next-test-utils'

describe('useLinkStatus', () => {
  const { next } = nextTestSetup({
    files: __dirname,
  })

  it('should show pending state for the last link clicked when clicking multiple links in a row', async () => {
    const browser = await next.browser('/')

    
    await browser.elementById('post-1-link').click()

    
    await browser.elementById('post-2-link').click()

    
    expect(await browser.elementById('post-2-loading').text()).toBe('(Loading)')

    
    const post1Loading = await browser.elementsByCss('#post-1-loading')
    expect(post1Loading.length).toBe(0)

    
    await browser.waitForIdleNetwork()
    await browser.waitForElementByCss('[data-testid="post-2-page"]')
  })

  it('should remove pending state after shallow routing', async () => {
    const browser = await next.browser('/')

    
    await browser.elementById('post-1-link').click()

    
    expect(await browser.elementById('post-1-loading').text()).toBe('(Loading)')

    
    await browser.elementById('enable-debug-btn').click()

    
    await retry(async () => {
      expect(
        await browser.elementByCss('[data-testid="debug-mode"]').text()
      ).toBe('Debug Mode Enabled')
    })

    
    const post1LoadingElements = await browser.elementsByCss('#post-1-loading')
    expect(post1LoadingElements.length).toBe(0)
  })

  it('should remove pending state after browser back navigation', async () => {
    const browser = await next.browser('/')

    
    await browser.elementById('post-1-link').click()

    
    await browser.waitForIdleNetwork()
    await browser.waitForElementByCss('[data-testid="post-1-page"]')

    
    await browser.elementById('post-2-link').click()

    
    expect(await browser.elementById('post-2-loading').text()).toBe('(Loading)')

    
    await browser.back()

    
    
    await browser.waitForIdleNetwork()
    await browser.waitForElementByCss('[data-testid="home-link"]')

    
    const post2LoadingElements = await browser.elementsByCss('#post-2-loading')
    expect(post2LoadingElements.length).toBe(0)
  })

  it('should show pending state when navigating to the same path', async () => {
    const browser = await next.browser('/')

    
    await browser.elementById('post-1-link').click()

    
    await browser.waitForIdleNetwork()
    await browser.waitForElementByCss('[data-testid="post-1-page"]')

    
    await browser.elementById('post-1-link').click()
    
    expect(await browser.elementById('post-1-loading').text()).toBe('(Loading)')

    
    await browser.waitForIdleNetwork()
    await browser.waitForElementByCss('[data-testid="post-1-page"]')
  })

  it('should remove pending state when navigation starts by router.push', async () => {
    const browser = await next.browser('/')

    
    await browser.elementById('post-1-link').click()

    
    expect(await browser.elementById('post-1-loading').text()).toBe('(Loading)')

    
    await browser.elementById('router-push-2-btn').click()

    
    const post1Loading = await browser.elementsByCss('#post-1-loading')
    expect(post1Loading.length).toBe(0)

    
    await browser.waitForIdleNetwork()
    await browser.waitForElementByCss('[data-testid="post-2-page"]')
  })

  it('should remove pending state when server action triggers a redirect', async () => {
    const browser = await next.browser('/post/1')
    await browser.waitForIdleNetwork()
    await browser.waitForElementByCss('[data-testid="post-1-page"]')

    
    await browser.elementById('post-2-link').click()

    
    expect(await browser.elementById('post-2-loading').text()).toBe('(Loading)')

    
    await browser.elementById('server-action-home-btn').click()

    await waitFor(1000) 

    
    const post2Loading = await browser.elementsByCss('#post-2-loading')
    expect(post2Loading.length).toBe(0)

    
    await browser.waitForIdleNetwork()
    await browser.waitForElementByCss('[data-testid="home-link"]')
  })
})
