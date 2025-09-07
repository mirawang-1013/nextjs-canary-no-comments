import { nextTestSetup } from 'e2e-utils'


;(process.env.IS_TURBOPACK_TEST ? describe : describe.skip)(
  'hmr-intercept-routes',
  () => {
    const { next } = nextTestSetup({
      files: __dirname,
    })

    it('should update intercept routes via HMR', async () => {
      const browser = await next.browser('/')
      expect(await browser.elementByCss('h1').text()).toBe('Main Page')

      const parallelDefaultContent = await next.readFile(
        'fixtures/@intercept/default.js'
      )

      const parallelInterceptContent = await next.readFile(
        'fixtures/@intercept/(.)intercept/page.js'
      )

      
      await next.patchFile('app/@intercept/default.js', parallelDefaultContent)
      await next.patchFile(
        'app/@intercept/(.)intercept/page.js',
        parallelInterceptContent
      )

      
      const rootLayoutContent = await next.readFile('app/layout.js')
      const fixtureLayoutContent = await next.readFile('fixtures/layout.js')

      
      await next.patchFile('app/layout.js', fixtureLayoutContent)

      
      await browser.waitForElementByCss('#default-intercept')
      expect(await browser.elementById('default-intercept').text()).toBe(
        "I'm the default intercept"
      )

      
      await browser.elementById('to-intercept').click()
      await browser.waitForElementByCss('#intercept')
      expect(await browser.elementById('intercept').text()).toBe(
        "I'm the intercept"
      )

      
      await next.patchFile('app/layout.js', rootLayoutContent)
      await next.deleteFile('app/@intercept')
    })
  }
)
