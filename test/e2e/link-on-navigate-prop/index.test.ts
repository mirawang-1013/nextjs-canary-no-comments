import { nextTestSetup } from 'e2e-utils'

describe('<Link /> onNavigate prop', () => {
  const { next } = nextTestSetup({
    files: __dirname,
  })

  const routers = [
    { name: 'App Router', path: '/app-router' },
    { name: 'Pages Router', path: '/pages-router' },
  ]

  routers.forEach(({ name, path }) => {
    describe(name, () => {
      it('should trigger onClick but not onNavigate when using modifier key', async () => {
        const browser = await next.browser(path)

        
        expect(await browser.elementById('is-clicked').text()).toBe(
          'isClicked: false'
        )
        expect(await browser.elementById('is-navigated').text()).toBe(
          'isNavigated: false'
        )

        
        const platform = process.platform
        const modifierKey = platform === 'darwin' ? 'Meta' : 'Control'

        
        await browser.keydown(modifierKey)

        
        await browser.elementById('link-to-subpage').click()

        
        await browser.keyup(modifierKey)

        await browser.waitForIdleNetwork()

        
        expect(await browser.elementById('is-clicked').text()).toBe(
          'isClicked: true'
        )
        expect(await browser.elementById('is-navigated').text()).toBe(
          'isNavigated: false'
        )
      })

      it('should trigger both onClick and onNavigate for internal navigation', async () => {
        const browser = await next.browser(path)

        
        expect(await browser.elementById('is-clicked').text()).toBe(
          'isClicked: false'
        )
        expect(await browser.elementById('is-navigated').text()).toBe(
          'isNavigated: false'
        )

        
        await browser.elementById('link-to-subpage').click()
        await browser.waitForIdleNetwork()

        
        expect(await browser.elementById('is-clicked').text()).toBe(
          'isClicked: true'
        )
        expect(await browser.elementById('is-navigated').text()).toBe(
          'isNavigated: true'
        )
      })

      it('should prevent navigation when onNavigate calls preventDefault', async () => {
        const browser = await next.browser(path)

        
        expect(await browser.elementById('is-locked').text()).toBe(
          'isLocked: false'
        )

        
        await browser.elementById('toggle-lock').click()
        expect(await browser.elementById('is-locked').text()).toBe(
          'isLocked: true'
        )

        
        await browser.elementById('link-to-subpage').click()
        await browser.waitForIdleNetwork()

        
        expect(await browser.elementById('is-clicked').text()).toBe(
          'isClicked: true'
        )
        expect(await browser.elementById('is-navigated').text()).toBe(
          'isNavigated: false'
        )

        
        expect(await browser.url()).toContain(path)
      })

      it('should only trigger onClick for external links with target="_blank"', async () => {
        const browser = await next.browser(path)

        
        expect(await browser.elementById('is-clicked').text()).toBe(
          'isClicked: false'
        )
        expect(await browser.elementById('is-navigated').text()).toBe(
          'isNavigated: false'
        )

        
        await browser.elementById('external-link-with-target').click()
        await browser.waitForIdleNetwork()

        
        expect(await browser.elementById('is-clicked').text()).toBe(
          'isClicked: true'
        )
        expect(await browser.elementById('is-navigated').text()).toBe(
          'isNavigated: false'
        )
      })

      it('should only trigger onClick for download links', async () => {
        const browser = await next.browser(path)

        
        expect(await browser.elementById('is-clicked').text()).toBe(
          'isClicked: false'
        )
        expect(await browser.elementById('is-navigated').text()).toBe(
          'isNavigated: false'
        )

        
        await browser.elementById('download-link').click()
        await browser.waitForIdleNetwork()

        
        expect(await browser.elementById('is-clicked').text()).toBe(
          'isClicked: true'
        )
        expect(await browser.elementById('is-navigated').text()).toBe(
          'isNavigated: false'
        )
      })

      it('should only trigger both onClick for external links', async () => {
        const alerts: string[] = []
        const browser = await next.browser(path, {
          beforePageLoad(page) {
            page.on('dialog', (dialog) => {
              alerts.push(dialog.message())
              dialog.dismiss()
            })
          },
        })

        await browser.elementById('external-link').click()
        await browser.waitForIdleNetwork()

        expect(alerts).toEqual(['onClick'])
      })

      it('should replace history state for external links with replace prop', async () => {
        const browser = await next.browser(path)

        
        const initialLength = await browser.eval('history.length')

        
        await browser.elementById('external-link-with-replace').click()
        await browser.waitForIdleNetwork()

        
        const finalLength = await browser.eval('history.length')
        expect(finalLength).toBe(initialLength)
      })
    })
  })
})
