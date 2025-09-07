import { nextTestSetup } from 'e2e-utils'

describe('next-dist-client-esm-import', () => {
  const dependencies = require('./package.json').dependencies

  if ((global as any).isNextDeploy) {
    
    
    dependencies['@monorepo/adapter-next'] = 'file:./adapter-next'
  }

  const { next } = nextTestSetup({
    files: __dirname,
    dependencies,
  })

  it('should resolve ESM modules that have "next/dist/client" in their filename', async () => {
    
    
    const browser = await next.browser('/')
    expect(await browser.elementByCss('p').text()).toBe('hello world')
  })
})
