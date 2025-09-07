import { nextTestSetup } from 'e2e-utils'

describe('css-chunking', () => {
  const { next } = nextTestSetup({ files: __dirname })

  
  
  
  
  ;(process.env.IS_TURBOPACK_TEST ? it.skip : it)(
    'should be possible to disable the chunking plugin',
    async () => {
      const $ = await next.render$('/')
      const stylesheets = $('link[rel="stylesheet"]')
      stylesheets.each(async (_, element) => {
        const href = element.attribs.href
        const result = await next.fetch(href)
        const css = await result.text()

        
        expect(css).not.toContain('.otherPage')
      })
    }
  )
})
