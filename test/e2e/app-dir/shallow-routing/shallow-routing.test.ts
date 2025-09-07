import { nextTestSetup } from 'e2e-utils'
import { check } from 'next-test-utils'

describe('shallow-routing', () => {
  const { next } = nextTestSetup({
    files: __dirname,
  })

  describe('pushState', () => {
    it('should support setting data', async () => {
      const browser = await next.browser('/a')
      expect(
        await browser
          .elementByCss('#to-pushstate-data')
          .click()
          .waitForElementByCss('#pushstate-data')
          .text()
      ).toBe('PushState Data')
      await browser
        .elementByCss('#push-state')
        .click()
        .waitForElementByCss('#state-updated')
        .elementByCss('#get-latest')
        .click()
      await check(
        () => browser.elementByCss('#my-data').text(),
        `{"foo":"bar"}`
      )
    })

    it('should support setting a different pathname reflected on usePathname', async () => {
      const browser = await next.browser('/a')
      expect(
        await browser
          .elementByCss('#to-pushstate-new-pathname')
          .click()
          .waitForElementByCss('#pushstate-pathname')
          .text()
      ).toBe('PushState Pathname')

      await browser.elementByCss('#push-pathname').click()

      
      await check(
        () => browser.elementByCss('#my-data').text(),
        '/my-non-existent-path'
      )

      
      expect(await browser.url()).toBe(`${next.url}/my-non-existent-path`)
    })

    it('should support setting a different searchParam reflected on useSearchParams', async () => {
      const browser = await next.browser('/a')
      expect(
        await browser
          .elementByCss('#to-pushstate-new-searchparams')
          .click()
          .waitForElementByCss('#pushstate-searchparams')
          .text()
      ).toBe('PushState SearchParams')

      await browser.elementByCss('#push-searchparams').click()

      
      await check(() => browser.elementByCss('#my-data').text(), 'foo')

      
      expect(await browser.url()).toBe(
        `${next.url}/pushstate-new-searchparams?query=foo`
      )

      
      await browser.elementByCss('#push-searchparams').click()

      
      await check(() => browser.elementByCss('#my-data').text(), 'foo-added')

      
      expect(await browser.url()).toBe(
        `${next.url}/pushstate-new-searchparams?query=foo-added`
      )
    })

    it('should support setting a different url using a string', async () => {
      const browser = await next.browser('/a')
      expect(
        await browser
          .elementByCss('#to-pushstate-string-url')
          .click()
          .waitForElementByCss('#pushstate-string-url')
          .text()
      ).toBe('PushState String Url')

      await browser.elementByCss('#push-string-url').click()

      
      await check(() => browser.elementByCss('#my-data').text(), 'foo')

      
      expect(await browser.url()).toBe(
        `${next.url}/pushstate-string-url?query=foo`
      )

      
      await browser.elementByCss('#push-string-url').click()

      
      await check(() => browser.elementByCss('#my-data').text(), 'foo-added')

      
      expect(await browser.url()).toBe(
        `${next.url}/pushstate-string-url?query=foo-added`
      )
    })

    it('should work when given a null state value', async () => {
      const browser = await next.browser('/a')
      expect(
        await browser
          .elementByCss('#to-pushstate-string-url')
          .click()
          .waitForElementByCss('#pushstate-string-url')
          .text()
      ).toBe('PushState String Url')

      await browser.elementByCss('#push-string-url-null').click()

      
      await check(() => browser.elementByCss('#my-data').text(), 'foo')

      
      expect(await browser.url()).toBe(
        `${next.url}/pushstate-string-url?query=foo`
      )

      
      await browser.elementByCss('#push-string-url-null').click()

      
      await check(() => browser.elementByCss('#my-data').text(), 'foo-added')

      
      expect(await browser.url()).toBe(
        `${next.url}/pushstate-string-url?query=foo-added`
      )
    })
  })

  it('should work when given an undefined state value', async () => {
    const browser = await next.browser('/a')
    expect(
      await browser
        .elementByCss('#to-pushstate-string-url')
        .click()
        .waitForElementByCss('#pushstate-string-url')
        .text()
    ).toBe('PushState String Url')

    await browser.elementByCss('#push-string-url-undefined').click()

    
    await check(() => browser.elementByCss('#my-data').text(), 'foo')

    
    expect(await browser.url()).toBe(
      `${next.url}/pushstate-string-url?query=foo`
    )

    
    await browser.elementByCss('#push-string-url-undefined').click()

    
    await check(() => browser.elementByCss('#my-data').text(), 'foo-added')

    
    expect(await browser.url()).toBe(
      `${next.url}/pushstate-string-url?query=foo-added`
    )
  })

  describe('replaceState', () => {
    it('should support setting data', async () => {
      const browser = await next.browser('/a')
      expect(
        await browser
          .elementByCss('#to-replacestate-data')
          .click()
          .waitForElementByCss('#replacestate-data')
          .text()
      ).toBe('ReplaceState Data')
      await browser
        .elementByCss('#replace-state')
        .click()
        .waitForElementByCss('#state-updated')
        .elementByCss('#get-latest')
        .click()
      await check(
        () => browser.elementByCss('#my-data').text(),
        `{"foo":"bar"}`
      )
    })

    it('should support setting a different pathname reflected on usePathname', async () => {
      const browser = await next.browser('/a')
      expect(
        await browser
          .elementByCss('#to-replacestate-new-pathname')
          .click()
          .waitForElementByCss('#replacestate-pathname')
          .text()
      ).toBe('ReplaceState Pathname')

      await browser.elementByCss('#replace-pathname').click()

      
      await check(
        () => browser.elementByCss('#my-data').text(),
        '/my-non-existent-path'
      )

      
      expect(await browser.url()).toBe(`${next.url}/my-non-existent-path`)
    })

    it('should support setting a different searchParam reflected on useSearchParams', async () => {
      const browser = await next.browser('/a')
      expect(
        await browser
          .elementByCss('#to-replacestate-new-searchparams')
          .click()
          .waitForElementByCss('#replacestate-searchparams')
          .text()
      ).toBe('ReplaceState SearchParams')

      await browser.elementByCss('#replace-searchparams').click()

      
      await check(() => browser.elementByCss('#my-data').text(), 'foo')

      
      expect(await browser.url()).toBe(
        `${next.url}/replacestate-new-searchparams?query=foo`
      )

      
      await browser.elementByCss('#replace-searchparams').click()

      
      await check(() => browser.elementByCss('#my-data').text(), 'foo-added')

      
      expect(await browser.url()).toBe(
        `${next.url}/replacestate-new-searchparams?query=foo-added`
      )
    })

    it('should support setting a different url using a string', async () => {
      const browser = await next.browser('/a')
      expect(
        await browser
          .elementByCss('#to-replacestate-string-url')
          .click()
          .waitForElementByCss('#replacestate-string-url')
          .text()
      ).toBe('ReplaceState String Url')

      await browser.elementByCss('#replace-string-url').click()

      
      await check(() => browser.elementByCss('#my-data').text(), 'foo')

      
      expect(await browser.url()).toBe(
        `${next.url}/replacestate-string-url?query=foo`
      )

      
      await browser.elementByCss('#replace-string-url').click()

      
      await check(() => browser.elementByCss('#my-data').text(), 'foo-added')

      
      expect(await browser.url()).toBe(
        `${next.url}/replacestate-string-url?query=foo-added`
      )
    })

    it('should work when given a null state value', async () => {
      const browser = await next.browser('/a')
      expect(
        await browser
          .elementByCss('#to-replacestate-string-url')
          .click()
          .waitForElementByCss('#replacestate-string-url')
          .text()
      ).toBe('ReplaceState String Url')

      await browser.elementByCss('#replace-string-url-null').click()

      
      await check(() => browser.elementByCss('#my-data').text(), 'foo')

      
      expect(await browser.url()).toBe(
        `${next.url}/replacestate-string-url?query=foo`
      )

      
      await browser.elementByCss('#replace-string-url-null').click()

      
      await check(() => browser.elementByCss('#my-data').text(), 'foo-added')

      
      expect(await browser.url()).toBe(
        `${next.url}/replacestate-string-url?query=foo-added`
      )
    })

    it('should work when given an undefined state value', async () => {
      const browser = await next.browser('/a')
      expect(
        await browser
          .elementByCss('#to-replacestate-string-url')
          .click()
          .waitForElementByCss('#replacestate-string-url')
          .text()
      ).toBe('ReplaceState String Url')

      await browser.elementByCss('#replace-string-url-undefined').click()

      
      await check(() => browser.elementByCss('#my-data').text(), 'foo')

      
      expect(await browser.url()).toBe(
        `${next.url}/replacestate-string-url?query=foo`
      )

      
      await browser.elementByCss('#replace-string-url-undefined').click()

      
      await check(() => browser.elementByCss('#my-data').text(), 'foo-added')

      
      expect(await browser.url()).toBe(
        `${next.url}/replacestate-string-url?query=foo-added`
      )
    })
  })

  describe('back and forward', () => {
    describe('client-side navigation', () => {
      it('should support setting a different pathname reflected on usePathname and then still support navigating back and forward', async () => {
        const browser = await next.browser('/a')
        expect(
          await browser
            .elementByCss('#to-pushstate-new-pathname')
            .click()
            .waitForElementByCss('#pushstate-pathname')
            .text()
        ).toBe('PushState Pathname')

        await browser.elementByCss('#push-pathname').click()

        
        await check(
          () => browser.elementByCss('#my-data').text(),
          '/my-non-existent-path'
        )

        
        expect(await browser.url()).toBe(`${next.url}/my-non-existent-path`)

        
        await browser.back()

        
        await check(
          () => browser.elementByCss('#my-data').text(),
          '/pushstate-new-pathname'
        )

        await browser.forward()

        
        await check(
          () => browser.elementByCss('#my-data').text(),
          '/my-non-existent-path'
        )
      })
    })

    
    describe('mpa navigation', () => {
      it('should support setting data and then still support navigating back and forward', async () => {
        const browser = await next.browser('/a')
        expect(
          await browser
            .elementByCss('#to-pushstate-data')
            .click()
            .waitForElementByCss('#pushstate-data')
            .text()
        ).toBe('PushState Data')
        await browser
          .elementByCss('#push-state')
          .click()
          .waitForElementByCss('#state-updated')
          .elementByCss('#get-latest')
          .click()

        await check(
          () => browser.elementByCss('#my-data').text(),
          `{"foo":"bar"}`
        )

        expect(
          await browser
            .elementByCss('#to-a-mpa')
            .click()
            .waitForElementByCss('#page-a')
            .text()
        ).toBe('Page A')

        
        await browser.back()

        
        await check(
          () => browser.elementByCss('#my-data').text(),
          `{"foo":"bar"}`
        )

        await browser.forward()

        await check(
          () =>
            browser
              .elementByCss('#to-a-mpa')
              .click()
              .waitForElementByCss('#page-a')
              .text(),
          'Page A'
        )
      })

      it('should support hash navigations while continuing to work for pushState/replaceState APIs', async () => {
        const browser = await next.browser('/a')
        expect(
          await browser
            .elementByCss('#to-pushstate-string-url')
            .click()
            .waitForElementByCss('#pushstate-string-url')
            .text()
        ).toBe('PushState String Url')

        await browser.elementByCss('#hash-navigation').click()

        
        expect(await browser.url()).toBe(
          `${next.url}/pushstate-string-url#content`
        )

        await browser.elementByCss('#push-string-url').click()

        
        await check(() => browser.elementByCss('#my-data').text(), 'foo')

        
        expect(await browser.url()).toBe(
          `${next.url}/pushstate-string-url?query=foo`
        )

        
        await browser.elementByCss('#push-string-url').click()

        
        await check(() => browser.elementByCss('#my-data').text(), 'foo-added')

        
        expect(await browser.url()).toBe(
          `${next.url}/pushstate-string-url?query=foo-added`
        )
      })
    })
  })
})
