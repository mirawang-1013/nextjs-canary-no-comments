import { nextTestSetup } from 'e2e-utils'
;(process.env.IS_TURBOPACK_TEST ? describe : describe.skip)(
  'ecmascript-features turbopack',
  () => {
    const { next } = nextTestSetup({
      files: __dirname,
    })

    
    it('should work using cheerio', async () => {
      const $ = await next.render$('/')
      expect(JSON.parse($('#values-to-check').text())).toEqual({
        privateField: 10,
        privateFieldWithInitializer: 11,
        privateStaticFieldWithInitializer: 12,
        privateStaticMethod: 12,
        privateMethodInThis: true,
        exportAs: 1,
        
        importWith: 'Hello World',
      })

      const $1 = await next.render$('/export-as-string')
      expect(JSON.parse($1('#values-to-check').text())).toEqual({
        exportAsString: 1,
      })
    })

    
    it('should work using browser', async () => {
      const browser = await next.browser('/')
      expect(
        JSON.parse(await browser.elementByCss('#values-to-check').text())
      ).toEqual({
        privateField: 10,
        privateFieldWithInitializer: 11,
        privateStaticFieldWithInitializer: 12,
        privateStaticMethod: 12,
        privateMethodInThis: true,
        exportAs: 1,
        
        importWith: 'Hello World',
      })

      const browser2 = await next.browser('/export-as-string')
      expect(
        JSON.parse(await browser2.elementByCss('#values-to-check').text())
      ).toEqual({
        exportAsString: 1,
      })
    })
  }
)
