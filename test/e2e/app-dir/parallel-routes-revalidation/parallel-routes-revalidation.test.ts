import { nextTestSetup } from 'e2e-utils'
import { check, retry } from 'next-test-utils'

describe('parallel-routes-revalidation', () => {
  const { next, isNextDev, isNextStart, isNextDeploy } = nextTestSetup({
    files: __dirname,
  })

  
  
  
  if (!isNextDeploy) {
    it('should submit the action and revalidate the page data', async () => {
      const browser = await next.browser('/')
      await check(() => browser.hasElementByCssSelector('#create-entry'), false)

      
      expect((await browser.elementsByCss('#entries li')).length).toBe(0)

      await browser.elementByCss("[href='/revalidate-modal']").click()

      await check(() => browser.hasElementByCssSelector('#create-entry'), true)

      await browser.elementById('create-entry').click()

      
      await retry(async () => {
        expect((await browser.elementsByCss('#entries li')).length).toBe(1)
      })

      await browser.elementById('create-entry').click()

      
      await retry(async () => {
        expect((await browser.elementsByCss('#entries li')).length).toBe(2)
      })

      await browser.elementByCss("[href='/']").click()

      
      await check(() => browser.hasElementByCssSelector('#create-entry'), false)
      await check(() => browser.elementByCss('body').text(), /Current Data/)
    })
  }

  it('should handle router.refresh() when called in a slot', async () => {
    const browser = await next.browser('/')
    await check(() => browser.hasElementByCssSelector('#refresh-router'), false)
    const currentRandomNumber = (
      await browser.elementById('random-number')
    ).text()
    await browser.elementByCss("[href='/refresh-modal']").click()
    await check(() => browser.hasElementByCssSelector('#refresh-router'), true)
    await browser.elementById('refresh-router').click()

    await check(async () => {
      const randomNumber = (await browser.elementById('random-number')).text()
      return randomNumber !== currentRandomNumber
    }, true)

    await browser.elementByCss("[href='/']").click()

    
    await check(() => browser.hasElementByCssSelector('#create-entry'), false)
    await check(() => browser.elementByCss('body').text(), /Current Data/)
  })

  it('should handle a redirect action when called in a slot', async () => {
    const browser = await next.browser('/')
    await check(() => browser.hasElementByCssSelector('#redirect'), false)
    await browser.elementByCss("[href='/redirect-modal']").click()
    await check(() => browser.hasElementByCssSelector('#redirect'), true)
    await browser.elementById('redirect').click()

    await check(() => browser.hasElementByCssSelector('#redirect'), false)
    await check(() => browser.elementByCss('body').text(), /Current Data/)
  })

  it.each([
    { path: '/detail-page' },
    { path: '/dynamic/foobar', param: 'foobar' },
    { path: '/catchall/foobar', param: 'foobar' },
  ])(
    'should not trigger interception when calling router.refresh() on an intercepted route ($path)',
    async (route) => {
      const browser = await next.browser(route.path)

      
      expect(await browser.elementById('detail-title').text()).toBe(
        'Detail Page (Non-Intercepted)'
      )
      const randomNumber = (await browser.elementById('random-number')).text()

      
      if (route.param) {
        expect(await browser.elementById('params').text()).toBe(route.param)
      }

      
      await browser.elementByCss('button').click()

      await retry(async () => {
        const newRandomNumber = await browser
          .elementById('random-number')
          .text()

        
        expect(randomNumber).not.toBe(newRandomNumber)

        
        expect(await browser.elementById('detail-title').text()).toBe(
          'Detail Page (Non-Intercepted)'
        )

        
        if (route.param) {
          expect(await browser.elementById('params').text()).toBe(route.param)
        }
      })
    }
  )

  it('should not trigger full page when calling router.refresh() on an intercepted route', async () => {
    const browser = await next.browser('/dynamic')
    await browser.elementByCss('a').click()

    
    expect(await browser.elementById('detail-title').text()).toBe(
      'Detail Page (Intercepted)'
    )
    const randomNumber = (await browser.elementById('random-number')).text()

    
    expect(await browser.elementById('params').text()).toBe('foobar')

    
    await browser.elementByCss('button').click()

    await retry(async () => {
      
      const newRandomNumber = await browser.elementById('random-number').text()

      
      expect(randomNumber).not.toBe(newRandomNumber)

      expect(await browser.elementById('detail-title').text()).toBe(
        'Detail Page (Intercepted)'
      )

      
      expect(await browser.elementById('params').text()).toBe('foobar')
    })
  })

  it('should not trigger the intercepted route when lazy-fetching missing data', async () => {
    const browser = await next.browser('/')

    
    await browser.elementByCss("[href='/detail-page']").click()

    
    expect(await browser.elementById('detail-title').text()).toBe(
      'Detail Page (Intercepted)'
    )

    
    await browser.refresh()

    
    expect(await browser.elementById('detail-title').text()).toBe(
      'Detail Page (Non-Intercepted)'
    )

    
    await browser.back()

    
    await browser.refresh()
    await browser.waitForIdleNetwork()

    
    await browser.forward()

    expect(await browser.elementById('detail-title').text()).toBe(
      'Detail Page (Non-Intercepted)'
    )
  })

  
  
  
  if (!isNextDeploy) {
    it('should refresh the correct page when a server action triggers a redirect', async () => {
      const browser = await next.browser('/redirect')
      await browser.elementByCss('button').click()

      await browser.elementByCss("[href='/revalidate-modal']").click()

      await check(() => browser.hasElementByCssSelector('#create-entry'), true)

      await browser.elementById('clear-entries').click()

      await retry(async () => {
        
        expect((await browser.elementsByCss('#entries li')).length).toBe(0)
      })

      await browser.elementById('create-entry').click()

      await retry(async () => {
        
        expect((await browser.elementsByCss('#entries li')).length).toBe(1)
      })
    })
  }

  describe.each([
    { basePath: '/refreshing', label: 'regular', withSearchParams: false },
    { basePath: '/refreshing', label: 'regular', withSearchParams: true },
    {
      basePath: '/dynamic-refresh/foo',
      label: 'dynamic',
      withSearchParams: false,
    },
    {
      basePath: '/dynamic-refresh/foo',
      label: 'dynamic',
      withSearchParams: true,
    },
  ])(
    'router.refresh ($label) - searchParams: $withSearchParams',
    ({ basePath, withSearchParams }) => {
      it('should correctly refresh data for the intercepted route and previously active page slot', async () => {
        const browser = await next.browser(basePath)
        let initialSearchParams: string | undefined

        if (withSearchParams) {
          
          await browser.elementById('update-search-params').click()

          await retry(async () => {
            initialSearchParams = await browser
              .elementById('search-params')
              .text()
            expect(initialSearchParams).toMatch(/^Params: "0\.\d+"$/)
          })
        }

        let initialRandomNumber = await browser
          .elementById('random-number')
          .text()
        await browser.elementByCss(`[href='${basePath}/login']`).click()

        
        let initialModalRandomNumber = await browser
          .elementById('modal-random')
          .text()

        
        await browser.elementById('refresh-button').click()

        await retry(async () => {
          const newRandomNumber = await browser
            .elementById('random-number')
            .text()
          const newModalRandomNumber = await browser
            .elementById('modal-random')
            .text()
          expect(initialRandomNumber).not.toBe(newRandomNumber)
          expect(initialModalRandomNumber).not.toBe(newModalRandomNumber)

          
          initialRandomNumber = newRandomNumber
          initialModalRandomNumber = newModalRandomNumber
        })

        
        await browser.elementById('revalidate-button').click()

        await retry(async () => {
          const newRandomNumber = await browser
            .elementById('random-number')
            .text()
          const newModalRandomNumber = await browser
            .elementById('modal-random')
            .text()
          expect(initialRandomNumber).not.toBe(newRandomNumber)
          expect(initialModalRandomNumber).not.toBe(newModalRandomNumber)

          if (withSearchParams) {
            
            await browser.elementById('update-search-params-modal').click()
            expect(
              await browser.elementById('search-params-modal').text()
            ).toMatch(/^Params: "0\.\d+"$/)

            
            expect(await browser.elementById('search-params').text()).toBe(
              initialSearchParams
            )
          }
        })

        
        await browser.refresh()

        const initialLoginPageRandomNumber = await browser
          .elementById('login-page-random')
          .text()

        
        await browser.elementById('refresh-button').click()

        await retry(async () => {
          const newLoginPageRandomNumber = await browser
            .elementById('login-page-random')
            .text()

          expect(newLoginPageRandomNumber).not.toBe(
            initialLoginPageRandomNumber
          )
        })
      })

      it('should correctly refresh data for previously intercepted modal and active page slot', async () => {
        const browser = await next.browser(basePath)

        await browser.elementByCss(`[href='${basePath}/login']`).click()

        
        let initialModalRandomNumber = await browser
          .elementById('modal-random')
          .text()

        await browser.elementByCss(`[href='${basePath}/other']`).click()
        

        let initialOtherPageRandomNumber = await browser
          .elementById('other-page-random')
          .text()

        
        await browser.elementById('refresh-button').click()

        await retry(async () => {
          const newModalRandomNumber = await browser
            .elementById('modal-random')
            .text()

          const newOtherPageRandomNumber = await browser
            .elementById('other-page-random')
            .text()
          expect(initialModalRandomNumber).not.toBe(newModalRandomNumber)
          expect(initialOtherPageRandomNumber).not.toBe(
            newOtherPageRandomNumber
          )
          
          initialOtherPageRandomNumber = newOtherPageRandomNumber
          initialModalRandomNumber = newModalRandomNumber
        })

        
        await browser.elementById('revalidate-button').click()

        await retry(async () => {
          const newModalRandomNumber = await browser
            .elementById('modal-random')
            .text()

          const newOtherPageRandomNumber = await browser
            .elementById('other-page-random')
            .text()
          expect(initialModalRandomNumber).not.toBe(newModalRandomNumber)
          expect(initialOtherPageRandomNumber).not.toBe(
            newOtherPageRandomNumber
          )
        })
      })
    }
  )

  describe('server action revalidation', () => {
    it('handles refreshing when multiple parallel slots are active', async () => {
      const browser = await next.browser('/nested-revalidate')

      const currentPageTime = await browser.elementById('page-now').text()

      expect(await browser.hasElementByCssSelector('#modal')).toBe(false)
      expect(await browser.hasElementByCssSelector('#drawer')).toBe(false)

      
      await browser.elementByCss("[href='/nested-revalidate/drawer']").click()
      await browser.waitForElementByCss('#drawer')

      
      await browser.elementByCss("[href='/nested-revalidate/modal']").click()
      await browser.waitForElementByCss('#modal')

      
      expect(await browser.hasElementByCssSelector('#modal')).toBe(true)
      expect(await browser.hasElementByCssSelector('#drawer')).toBe(true)

      
      const currentDrawerTime = await browser.elementById('drawer-now').text()

      
      await browser.elementById('modal-submit-button').click()

      await retry(async () => {
        
        expect(await browser.hasElementByCssSelector('#modal')).toBe(false)

        
        expect(await browser.hasElementByCssSelector('#drawer')).toBe(true)

        
        expect(await browser.elementById('drawer-now').text()).not.toEqual(
          currentDrawerTime
        )

        
        expect(await browser.elementById('page-now').text()).not.toEqual(
          currentPageTime
        )
      })
    })

    it('should not trigger a refresh for the page that is being redirected to', async () => {
      const rscRequests = []
      const prefetchRequests = []
      const browser = await next.browser('/redirect', {
        beforePageLoad(page) {
          page.on('request', async (req) => {
            const headers = await req.allHeaders()
            if (headers['rsc']) {
              const pathname = new URL(req.url()).pathname

              if (headers['next-router-prefetch']) {
                prefetchRequests.push(pathname)
              } else {
                rscRequests.push(pathname)
              }
            }
          })
        },
      })

      await browser.elementByCss('button').click()
      await browser.waitForElementByCss('#root-page')
      await browser.waitForIdleNetwork()

      await retry(async () => {
        if (!isNextDev) {
          expect(rscRequests.length).toBe(0)
        }

        if (isNextStart) {
          expect(prefetchRequests.length).toBe(4)
        }
      })
    })
  })
})
