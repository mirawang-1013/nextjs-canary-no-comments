import { nextTestSetup } from 'e2e-utils'
import { assertNoConsoleErrors } from 'next-test-utils'

describe('fallback-shells', () => {
  const { next, isNextDev, isNextDeploy, isNextStart } = nextTestSetup({
    files: __dirname,
  })

  describe('without IO', () => {
    it('should start and not postpone the response', async () => {
      const { browser, response } =
        await next.browserWithResponse('/without-io/world')

      expect(await browser.elementById('slug').text()).toBe('Hello /world')
      const headers = response.headers()

      if (isNextDeploy) {
        expect(headers['x-matched-path']).toBe('/without-io/[slug]')
      }

      
      
      expect(headers['x-nextjs-postponed']).not.toBe('1')
    })
  })

  describe('with cached IO', () => {
    describe('with generateStaticParams', () => {
      describe('and the page wrapped in Suspense', () => {
        describe('and the params accessed in the cached page', () => {
          it('resumes a postponed fallback shell', async () => {
            const { browser, response } = await next.browserWithResponse(
              '/with-cached-io/with-static-params/with-suspense/params-in-page/bar'
            )

            const lastModified = await browser
              .elementById('last-modified')
              .text()
            expect(lastModified).toInclude('Page /bar')
            expect(lastModified).toInclude('runtime')

            const layout = await browser.elementById('root-layout').text()
            expect(layout).toInclude(isNextDev ? 'runtime' : 'buildtime')

            const headers = response.headers()

            if (isNextDeploy) {
              expect(headers['x-matched-path']).toBe(
                '/with-cached-io/with-static-params/with-suspense/params-in-page/[slug]'
              )
            } else if (isNextStart) {
              expect(headers['x-nextjs-postponed']).toBe('1')
            }
          })

          it('does not produce hydration errors when resuming a fallback shell containing a layout with unused params', async () => {
            const browser = await next.browser(
              '/with-cached-io/with-static-params/with-suspense/params-in-page/bar',
              { pushErrorAsConsoleLog: true }
            )

            
            
            await assertNoConsoleErrors(browser)
          })

          
          it.skip('includes a cached layout with unused params in the fallback shell', async () => {
            const browser = await next.browser(
              '/with-cached-io/with-static-params/with-suspense/params-in-page/bar'
            )

            const layout = await browser.elementById('layout').text()

            
            
            
            expect(layout).toInclude(isNextDev ? 'runtime' : 'buildtime')
          })

          
          
          if (!isNextDeploy) {
            it('shares a cached parent layout between a prerendered route shell and the fallback shell', async () => {
              
              const browser = await next.browser(
                '/with-cached-io/with-static-params/with-suspense/params-in-page/foo'
              )

              const layoutDateRouteShell = await browser
                .elementById('root-layout')
                .text()

              expect(layoutDateRouteShell).toInclude(
                isNextDev ? 'runtime' : 'buildtime'
              )

              
              await browser.loadPage(
                new URL(
                  '/with-cached-io/with-static-params/with-suspense/params-in-page/bar',
                  next.url
                ).href
              )

              const layoutDateFallbackShell = await browser
                .elementById('root-layout')
                .text()

              expect(layoutDateRouteShell).toInclude(
                isNextDev ? 'runtime' : 'buildtime'
              )

              expect(layoutDateFallbackShell).toBe(layoutDateRouteShell)
            })

            
            it.skip('shares a cached layout with unused params between a prerendered route shell and the fallback shell', async () => {
              
              const browser = await next.browser(
                '/with-cached-io/with-static-params/with-suspense/params-in-page/foo'
              )

              const layoutDateRouteShell = await browser
                .elementById('layout')
                .text()

              expect(layoutDateRouteShell).toInclude(
                isNextDev ? 'runtime' : 'buildtime'
              )

              
              await browser.loadPage(
                new URL(
                  '/with-cached-io/with-static-params/with-suspense/params-in-page/bar',
                  next.url
                ).href
              )

              const layoutDateFallbackShell = await browser
                .elementById('layout')
                .text()

              expect(layoutDateRouteShell).toInclude(
                isNextDev ? 'runtime' : 'buildtime'
              )

              expect(layoutDateFallbackShell).toBe(layoutDateRouteShell)
            })
          }
        })

        describe('and the params accessed in cached non-page function', () => {
          it('resumes a postponed fallback shell', async () => {
            const { browser, response } = await next.browserWithResponse(
              '/with-cached-io/with-static-params/with-suspense/params-not-in-page/bar'
            )

            const lastModified = await browser
              .elementById('last-modified')
              .text()
            expect(lastModified).toInclude('Page /bar')
            expect(lastModified).toInclude('runtime')

            const layout = await browser.elementById('root-layout').text()
            expect(layout).toInclude(isNextDev ? 'runtime' : 'buildtime')

            const headers = response.headers()

            if (isNextDeploy) {
              expect(headers['x-matched-path']).toBe(
                '/with-cached-io/with-static-params/with-suspense/params-not-in-page/[slug]'
              )
            } else if (isNextStart) {
              expect(headers['x-nextjs-postponed']).toBe('1')
            }
          })
        })

        describe('and params.then/catch/finally passed to a cached function', () => {
          it('resumes a postponed fallback shell', async () => {
            const { browser, response } = await next.browserWithResponse(
              '/with-cached-io/with-static-params/with-suspense/params-then-in-page/bar'
            )

            const lastModified = await browser
              .elementById('last-modified')
              .text()
            expect(lastModified).toInclude('Page /bar')
            expect(lastModified).toInclude('runtime')

            const layout = await browser.elementById('root-layout').text()
            expect(layout).toInclude(isNextDev ? 'runtime' : 'buildtime')

            const headers = response.headers()

            if (isNextDeploy) {
              expect(headers['x-matched-path']).toBe(
                '/with-cached-io/with-static-params/with-suspense/params-then-in-page/[slug]'
              )
            } else if (isNextStart) {
              expect(headers['x-nextjs-postponed']).toBe('1')
            }
          })
        })

        describe('and the params transformed with an async function and then passed to a cached function', () => {
          it('resumes a postponed fallback shell', async () => {
            const { browser, response } = await next.browserWithResponse(
              '/with-cached-io/with-static-params/with-suspense/params-transformed/bar'
            )

            const lastModified = await browser
              .elementById('last-modified')
              .text()
            expect(lastModified).toInclude('Page /bar')
            expect(lastModified).toInclude('runtime')

            const layout = await browser.elementById('root-layout').text()
            expect(layout).toInclude(isNextDev ? 'runtime' : 'buildtime')

            const headers = response.headers()

            if (isNextDeploy) {
              expect(headers['x-matched-path']).toBe(
                '/with-cached-io/with-static-params/with-suspense/params-transformed/[slug]'
              )
            } else if (isNextStart) {
              expect(headers['x-nextjs-postponed']).toBe('1')
            }
          })
        })
      })

      describe('and the page not wrapped in Suspense', () => {
        describe('and the params accessed in the cached page', () => {
          it('does not resume a postponed fallback shell', async () => {
            const { browser, response } = await next.browserWithResponse(
              '/with-cached-io/with-static-params/without-suspense/params-in-page/bar'
            )

            const lastModified = await browser
              .elementById('last-modified')
              .text()
            expect(lastModified).toInclude('Page /bar')
            expect(lastModified).toInclude('runtime')

            const layout = await browser.elementById('root-layout').text()
            expect(layout).toInclude('runtime')

            const headers = response.headers()

            if (isNextDeploy) {
              expect(headers['x-matched-path']).toBe(
                '/with-cached-io/with-static-params/without-suspense/params-in-page/[slug]'
              )
            } else if (isNextStart) {
              expect(headers['x-nextjs-postponed']).not.toBe('1')
            }
          })

          
          
          if (!isNextDeploy) {
            it('does not render a fallback shell when using a params placeholder', async () => {
              
              const { browser, response } = await next.browserWithResponse(
                '/with-cached-io/with-static-params/without-suspense/params-in-page/[slug]'
              )

              expect(response.status()).toBe(200)

              
              
              
              
              const lastModified = await browser
                .elementById('last-modified')
                .text()
              expect(lastModified).toInclude('Page /%5Bslug%5D')
              expect(lastModified).toInclude('runtime')
            })
          }
        })

        describe('and the params accessed in a cached non-page function', () => {
          it('does not resume a postponed fallback shell', async () => {
            const { browser, response } = await next.browserWithResponse(
              '/with-cached-io/with-static-params/without-suspense/params-not-in-page/bar'
            )

            const lastModified = await browser
              .elementById('last-modified')
              .text()
            expect(lastModified).toInclude('Page /bar')
            expect(lastModified).toInclude('runtime')

            const layout = await browser.elementById('root-layout').text()
            expect(layout).toInclude('runtime')

            const headers = response.headers()

            if (isNextDeploy) {
              expect(headers['x-matched-path']).toBe(
                '/with-cached-io/with-static-params/without-suspense/params-not-in-page/[slug]'
              )
            } else if (isNextStart) {
              expect(headers['x-nextjs-postponed']).not.toBe('1')
            }
          })
        })

        describe('and params.then/catch/finally passed to a cached function', () => {
          it('does not resume a postponed fallback shell', async () => {
            const { browser, response } = await next.browserWithResponse(
              '/with-cached-io/with-static-params/without-suspense/params-then-in-page/bar'
            )

            const lastModified = await browser
              .elementById('last-modified')
              .text()
            expect(lastModified).toInclude('Page /bar')
            expect(lastModified).toInclude('runtime')

            const layout = await browser.elementById('root-layout').text()
            expect(layout).toInclude('runtime')

            const headers = response.headers()

            if (isNextDeploy) {
              expect(headers['x-matched-path']).toBe(
                '/with-cached-io/with-static-params/without-suspense/params-then-in-page/[slug]'
              )
            } else if (isNextStart) {
              expect(headers['x-nextjs-postponed']).not.toBe('1')
            }
          })
        })

        describe('and the params transformed with an async function and then passed to a cached function', () => {
          it('does not resume a postponed fallback shell', async () => {
            const { browser, response } = await next.browserWithResponse(
              '/with-cached-io/with-static-params/without-suspense/params-transformed/bar'
            )

            const lastModified = await browser
              .elementById('last-modified')
              .text()
            expect(lastModified).toInclude('Page /bar')
            expect(lastModified).toInclude('runtime')

            const layout = await browser.elementById('root-layout').text()
            expect(layout).toInclude('runtime')

            const headers = response.headers()

            if (isNextDeploy) {
              expect(headers['x-matched-path']).toBe(
                '/with-cached-io/with-static-params/without-suspense/params-transformed/[slug]'
              )
            } else if (isNextStart) {
              expect(headers['x-nextjs-postponed']).not.toBe('1')
            }
          })
        })
      })
    })

    describe('without generateStaticParams', () => {
      describe('and the params accessed in the cached page', () => {
        it('resumes a postponed fallback shell', async () => {
          const { browser, response } = await next.browserWithResponse(
            '/with-cached-io/without-static-params/params-in-page/foo'
          )

          const lastModified = await browser.elementById('last-modified').text()
          expect(lastModified).toInclude('Page /foo')
          expect(lastModified).toInclude('runtime')

          const layout = await browser.elementById('root-layout').text()
          expect(layout).toInclude(isNextDev ? 'runtime' : 'buildtime')

          const headers = response.headers()

          if (isNextDeploy) {
            expect(headers['x-matched-path']).toBe(
              '/with-cached-io/without-static-params/params-in-page/[slug]'
            )
          } else if (isNextStart) {
            expect(headers['x-nextjs-postponed']).toBe('1')
          }
        })

        
        it.skip('does not produce hydration errors when resuming a fallback shell containing a layout with unused params', async () => {
          const browser = await next.browser(
            '/with-cached-io/without-static-params/params-in-page/bar',
            { pushErrorAsConsoleLog: true }
          )

          
          
          await assertNoConsoleErrors(browser)
        })

        
        it.skip('includes a cached layout with unused params in the fallback shell', async () => {
          const browser = await next.browser(
            '/with-cached-io/without-static-params/params-in-page/bar'
          )

          const layout = await browser.elementById('layout').text()

          
          
          
          expect(layout).toInclude(isNextDev ? 'runtime' : 'buildtime')
        })
      })

      describe('and the params accessed in cached non-page function', () => {
        it('resumes a postponed fallback shell', async () => {
          const { browser, response } = await next.browserWithResponse(
            '/with-cached-io/without-static-params/params-not-in-page/foo'
          )

          const lastModified = await browser.elementById('last-modified').text()
          expect(lastModified).toInclude('Page /foo')
          expect(lastModified).toInclude('runtime')

          const layout = await browser.elementById('root-layout').text()
          expect(layout).toInclude(isNextDev ? 'runtime' : 'buildtime')

          const headers = response.headers()

          if (isNextDeploy) {
            expect(headers['x-matched-path']).toBe(
              '/with-cached-io/without-static-params/params-not-in-page/[slug]'
            )
          } else if (isNextStart) {
            expect(headers['x-nextjs-postponed']).toBe('1')
          }
        })
      })

      describe('and params.then/catch/finally passed to a cached function', () => {
        it('resumes a postponed fallback shell', async () => {
          const { browser, response } = await next.browserWithResponse(
            '/with-cached-io/without-static-params/params-then-in-page/foo'
          )

          const lastModified = await browser.elementById('last-modified').text()
          expect(lastModified).toInclude('Page /foo')
          expect(lastModified).toInclude('runtime')

          const layout = await browser.elementById('root-layout').text()
          expect(layout).toInclude(isNextDev ? 'runtime' : 'buildtime')

          const headers = response.headers()

          if (isNextDeploy) {
            expect(headers['x-matched-path']).toBe(
              '/with-cached-io/without-static-params/params-then-in-page/[slug]'
            )
          } else if (isNextStart) {
            expect(headers['x-nextjs-postponed']).toBe('1')
          }
        })
      })
    })
  })

  if (isNextStart) {
    it('should not log a HANGING_PROMISE_REJECTION error', async () => {
      expect(next.cliOutput).not.toContain('HANGING_PROMISE_REJECTION')
    })
  }
})
