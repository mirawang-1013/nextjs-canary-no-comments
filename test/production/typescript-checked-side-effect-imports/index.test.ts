import { nextTestSetup } from 'e2e-utils'

describe('Imports of server/client-only with noUncheckedSideEffectImports', () => {
  const { next, skipped } = nextTestSetup({
    files: __dirname,
    skipDeployment: true, 
    skipStart: true,
  })
  if (skipped) return

  let buildResult: Awaited<ReturnType<(typeof next)['build']>>
  beforeAll(async () => {
    buildResult = await next.build()
  })

  it('Should build without typescript errors', async () => {
    
    
    expect(buildResult.cliOutput).not.toContain('server-only')
    expect(buildResult.cliOutput).not.toContain('client-only')
    expect(buildResult.exitCode).toBe(0)
  })
})
