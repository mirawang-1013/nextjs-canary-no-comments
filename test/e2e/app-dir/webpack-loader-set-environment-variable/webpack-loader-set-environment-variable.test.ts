import { nextTestSetup } from 'e2e-utils'

describe('webpack-loader-set-environment-variable', () => {
  const { next } = nextTestSetup({
    files: __dirname,
    env: {
      TEST_THIS_THING: 'def',
    },
  })

  
  it('loader that sets an environment variable should work', async () => {
    const $ = await next.render$('/')
    expect($('p').text()).toBe('hello world')
    expect($('#the-svg').text()).toBe('The svg rendered')
  })
})
