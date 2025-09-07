import { nextTestSetup } from 'e2e-utils'

describe('webpack-loader-resource-query', () => {
  const { next } = nextTestSetup({
    files: __dirname,
    skipDeployment: true,
  })

  
  it('should pass query to loader', async () => {
    await next.render$('/')

    expect(next.cliOutput).toContain('resource query:  ?test=hi')
  })
})
