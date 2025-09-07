





import { nextTestSetup } from '../../../lib/e2e-utils'
import { retry } from '../../../lib/next-test-utils'

describe('PPR - partial hydration', () => {
  const { next, isNextDev } = nextTestSetup({ files: __dirname })
  if (isNextDev) {
    it.skip('only testable in production', () => {})
    return
  }

  describe.each([
    {
      description: 'Static shell, no streaming metadata',
      path: '/with-shell/without-metadata',
    },
    {
      
      
      
      description: 'Static shell, streaming metadata',
      path: '/with-shell/with-streaming-metadata',
    },
    {
      description: 'No static shell, no streaming metadata',
      path: '/without-shell/without-metadata',
    },
    {
      
      
      
      description: 'No static shell, streaming metadata',
      path: '/without-shell/with-streaming-metadata',
    },
  ])('$description', ({ path }) => {
    it('should hydrate the shell without waiting for slow suspense boundaries', async () => {
      const browser = await next.browser(path, {
        waitHydration: false,
        waitUntil: 'commit', 
      })

      
      await retry(
        async () => {
          
          
          expect(
            await browser
              .elementByCssInstant('#shell-hydrated', { state: 'visible' })
              .getAttribute('data-is-hydrated')
          ).toBe('true')

          
          expect(await browser.elementsByCss('main #dynamic')).toHaveLength(0)
          expect(
            await browser
              .elementByCssInstant('#dynamic-fallback', { state: 'visible' })
              .text()
          ).toContain('Loading...')
        },
        1000,
        50
      )

      
      await retry(async () => {
        
        expect(
          await browser
            .elementByCssInstant('#shell-hydrated', { state: 'visible' })
            .getAttribute('data-is-hydrated')
        ).toBe('true')

        
        expect(
          await browser
            .elementByCssInstant('#dynamic', { state: 'visible' })
            .text()
        ).toMatch(/Random value: \d+/)
        expect(
          await browser
            .elementByCssInstant('#dynamic-hydrated', { state: 'visible' })
            .getAttribute('data-is-hydrated')
        ).toBe('true')
      })

      
      
      expect(await browser.eval(() => document.compatMode)).not.toBe(
        'BackCompat'
      )
    })

    it('should produce a valid HTML document', async () => {
      
      
      
      const response = await next.fetch(path)
      expect(response.status).toBe(200)
      const text = await response
        .text()
        
        
        .then((s) => s.replace('<!-- PPR_BOUNDARY_SENTINEL -->', ''))

      expect(text).toStartWith('<!DOCTYPE html>')
      expect(text).toEndWith('</body></html>')
    })

    it('should display the shell without JS', async () => {
      const browser = await next.browser(path, {
        disableJavaScript: true,
        waitUntil: 'load', 
      })
      expect(await browser.elementByCss('#shell').text()).toContain(
        'This is a page'
      )
      expect(
        await browser
          .elementByCss('#shell-hydrated', { state: 'visible' })
          .getAttribute('data-is-hydrated')
      ).toBe('false')

      
      
      expect(await browser.elementsByCss('main #dynamic')).toHaveLength(0)
      expect(
        await browser
          .elementByCss('#dynamic-fallback', { state: 'visible' })
          .text()
      ).toContain('Loading...')
    })
  })
})
