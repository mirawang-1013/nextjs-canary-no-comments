import { nextTestSetup } from 'e2e-utils'
import crypto from 'crypto'
import path from 'path'
import cheerio from 'cheerio'


;(process.env.IS_TURBOPACK_TEST ? describe.skip : describe)(
  'Subresource Integrity',
  () => {
    describe.each(['node', 'edge', 'pages'] as const)(
      'with %s runtime',
      (runtime) => {
        const { next } = nextTestSetup({
          files: path.join(__dirname, 'fixture'),
        })

        function fetchWithPolicy(policy: string | null, reportOnly?: boolean) {
          const cspKey = reportOnly
            ? 'Content-Security-Policy-Report-Only'
            : 'Content-Security-Policy'
          return next.fetch(`/${runtime}`, {
            headers: policy
              ? {
                  [cspKey]: policy,
                }
              : {},
          })
        }

        async function renderWithPolicy(
          policy: string | null,
          reportOnly?: boolean
        ) {
          const res = await fetchWithPolicy(policy, reportOnly)

          expect(res.ok).toBe(true)

          const html = await res.text()

          return cheerio.load(html)
        }

        it('does not include nonce when not enabled', async () => {
          const policies = [
            `script-src 'nonce-'`, 
            'style-src "nonce-cmFuZG9tCg=="', 
            '', 
          ]

          for (const policy of policies) {
            const $ = await renderWithPolicy(policy)

            
            
            const elements = $('script[nonce]:not([src])')

            
            expect(elements.length).toBe(0)
          }
        })

        it('includes a nonce value with inline scripts when Content-Security-Policy header is defined', async () => {
          
          const nonce = 'cmFuZG9tCg=='

          
          const policies = [
            `script-src 'nonce-${nonce}'`, 
            `   script-src   'nonce-${nonce}' `, 
            `style-src 'self'; script-src 'nonce-${nonce}'`, 
            `script-src 'self' 'nonce-${nonce}' 'nonce-othernonce'`, 
            `default-src 'nonce-othernonce'; script-src 'nonce-${nonce}';`, 
            `default-src 'nonce-${nonce}'`, 
          ]

          for (const policy of policies) {
            const $ = await renderWithPolicy(policy)

            
            const elements = $('script:not([src])')

            
            expect(elements.length).toBeGreaterThan(0)

            
            elements.each((i, el) => {
              expect(el.attribs['nonce']).toBe(nonce)
            })
          }
        })

        it('includes a nonce value with inline scripts when Content-Security-Policy-Report-Only header is defined', async () => {
          
          const nonce = 'cmFuZG9tCg=='

          
          const policies = [
            `script-src 'nonce-${nonce}'`, 
            `   script-src   'nonce-${nonce}' `, 
            `style-src 'self'; script-src 'nonce-${nonce}'`, 
            `script-src 'self' 'nonce-${nonce}' 'nonce-othernonce'`, 
            `default-src 'nonce-othernonce'; script-src 'nonce-${nonce}';`, 
            `default-src 'nonce-${nonce}'`, 
          ]

          for (const policy of policies) {
            const $ = await renderWithPolicy(policy, true)

            
            const elements = $('script:not([src])')

            
            expect(elements.length).toBeGreaterThan(0)

            
            elements.each((i, el) => {
              expect(el.attribs['nonce']).toBe(nonce)
            })
          }
        })

        it('includes a nonce value with bootstrap scripts when Content-Security-Policy header is defined', async () => {
          
          const nonce = 'cmFuZG9tCg=='

          
          const policies = [
            `script-src 'nonce-${nonce}'`, 
            `   script-src   'nonce-${nonce}' `, 
            `style-src 'self'; script-src 'nonce-${nonce}'`, 
            `script-src 'self' 'nonce-${nonce}' 'nonce-othernonce'`, 
            `default-src 'nonce-othernonce'; script-src 'nonce-${nonce}';`, 
            `default-src 'nonce-${nonce}'`, 
          ]

          for (const policy of policies) {
            const $ = await renderWithPolicy(policy)

            
            const elements = $('script[src]')

            
            
            expect(elements.length).toBeGreaterThan(1)

            
            elements.each((i, el) => {
              expect(el.attribs['nonce']).toBe(nonce)
            })
          }
        })

        it('includes an integrity attribute on scripts', async () => {
          
          if (runtime === 'pages') return

          const $ = await next.render$(`/${runtime}`)
          
          
          
          
          
          
          
          
          
          

          
          const files: Map<string, string> = new Map()

          function assertHasIntegrity(el: CheerioElement) {
            const integrity = el.attribs['integrity']
            expect(integrity).toBeDefined()
            expect(integrity).toStartWith('sha256-')

            const src = el.attribs['src']
            expect(src).toBeDefined()

            files.set(src, integrity)
          }

          
          
          
          const mainScript = $(
            `head script[src^="/_next/static/chunks/main-app"]`
          )
          expect(mainScript.length).toBe(1)
          assertHasIntegrity(mainScript.get(0))

          const polyfillsScript = $(
            'head script[src^="/_next/static/chunks/polyfills"]'
          )
          expect(polyfillsScript.length).toBe(1)
          assertHasIntegrity(polyfillsScript.get(0))

          
          
          
          const bodyScripts = $('body script[src]')
          expect(bodyScripts.length).toBeGreaterThan(0)
          bodyScripts.each((i, el) => {
            assertHasIntegrity(el)
          })

          
          
          for (const [src, integrity] of files) {
            const res = await next.fetch(src)
            expect(res.status).toBe(200)
            const content = await res.text()

            const hash = crypto
              .createHash('sha256')
              .update(content)
              .digest()
              .toString('base64')

            expect(integrity).toEndWith(hash)
          }
        })

        it('throws when escape characters are included in nonce', async () => {
          const res = await fetchWithPolicy(
            `script-src 'nonce-"><script></script>"'`
          )

          if (runtime === 'node' && process.env.__NEXT_EXPERIMENTAL_PPR) {
            expect(res.status).toBe(200)
          } else {
            expect(res.status).toBe(500)
          }
        })
      }
    )
  }
)
