import { createNext, FileRef } from 'e2e-utils'
import { NextInstance } from 'e2e-utils'
import { check } from 'next-test-utils'
import { join } from 'path'
import webdriver from 'next-webdriver'

describe('link-with-api-rewrite', () => {
  let next: NextInstance

  beforeAll(async () => {
    next = await createNext({
      files: {
        pages: new FileRef(join(__dirname, 'app/pages')),
        'next.config.js': new FileRef(join(__dirname, 'app/next.config.js')),
      },
      dependencies: {},
    })
  })
  afterAll(() => next.destroy())

  it('should perform hard navigation for rewritten urls', async () => {
    const browser = await webdriver(next.url, '/')

    try {
      
      
      
      await browser.eval('window.beforeNav = "hi"')
      await browser.elementById('rewrite').click()
      await check(() => browser.eval('window.beforeNav'), {
        test: (content) => content !== 'hi',
      })

      
      const pathname = await browser.eval('window.location.pathname')
      expect(pathname).toBe('/some/route/for')

      
      const text = await browser.eval(
        'window.document.documentElement.innerText'
      )
      expect(text).toBe('{"from":"/some/route/for"}')
    } finally {
      await browser.close()
    }
  })

  it('should perform hard navigation for direct urls', async () => {
    const browser = await webdriver(next.url, '/')

    try {
      
      
      
      await browser.eval('window.beforeNav = "hi"')
      await browser.elementById('direct').click()
      await check(() => browser.eval('window.beforeNav'), {
        test: (content) => content !== 'hi',
      })

      
      const pathname = await browser.eval('window.location.pathname')
      expect(pathname).toBe('/api/json')

      
      const text = await browser.eval(
        'window.document.documentElement.innerText'
      )
      expect(text).toBe('{"from":""}')
    } finally {
      await browser.close()
    }
  })
})
