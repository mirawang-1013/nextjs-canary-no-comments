import { nextTestSetup } from 'e2e-utils'

describe('multiple-compiles-single-route', () => {
  const { next } = nextTestSetup({
    files: __dirname,
  })

  
  it('should not compile additional matching paths', async () => {
    const logs: string[] = []
    next.on('stdout', (log) => {
      logs.push(log)
    })
    await next.render('/about')
    
    expect(logs.some((log) => log.includes('/[slug]'))).toBe(false)
  })
})
