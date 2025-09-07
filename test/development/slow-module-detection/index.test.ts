import { nextTestSetup } from 'e2e-utils'
import { fetchViaHTTP } from 'next-test-utils'
;(process.env.IS_TURBOPACK_TEST ? describe.skip : describe)(
  'Slow Module Detection',
  () => {
    const { next } = nextTestSetup({
      files: __dirname,
      overrideFiles: {
        'utils/slow-module.js': `
          // This module is intentionally made complex to trigger slow compilation
          ${Array(2000)
            .fill(0)
            .map(
              (_, i) => `
              export const value${i} = ${JSON.stringify(
                Array(100).fill(`some-long-string-${i}`).join('')
              )}
            `
            )
            .join('\n')}
        `,
      },
    })

    it('should detect slow modules in webpack mode', async () => {
      let logs = ''
      next.on('stdout', (log) => {
        logs += log
      })

      
      await fetchViaHTTP(next.url, '/')

      
      await new Promise((resolve) => setTimeout(resolve, 1000))

      
      expect(logs).toContain('🐌 Detected slow modules while compiling client:')
      expect(logs).toContain('./utils/slow-module.js')
    })
  }
)
