import { isNextDev, nextTestSetup } from 'e2e-utils'
import { retry } from 'next-test-utils'

describe('after during server shutdown - custom server', () => {
  const { next, skipped } = nextTestSetup({
    files: __dirname,
    startCommand: 'node server.mjs',
    serverReadyPattern: /Custom server started/,
    forcedPort: 'random',
    skipStart: true,
    skipDeployment: true, 
    env: {
      NODE_ENV: isNextDev ? 'development' : 'production',
      DEBUG: '1',
    },
  })
  if (skipped) {
    return
  }

  beforeEach(async () => {
    await next.start()
  })

  afterEach(async () => {
    
    await next.stop()
  }, 10_000)

  
  
  it.each(['SIGINT', 'SIGTERM'] as const)(
    'waits for after callbacks when the server receives %s',
    async (signal) => {
      await next.render('/')
      await retry(async () => {
        expect(next.cliOutput).toInclude('[after] starting sleep')
      })
      await next.stop(signal)
      expect(next.cliOutput).toInclude('[after] finished sleep')
    }
  )
})
