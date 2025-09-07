
import { nextServer } from 'next-test-utils'
import { join } from 'path'
const appDir = join(__dirname, '../')



process.env.__NEXT_TEST_MODE = 'jest'

describe('Production Usage without production build', () => {
  it('should show error when there is no production build', async () => {
    await expect(async () => {
      const srv = nextServer({
        dir: appDir,
        dev: false,
        quiet: true,
        customServer: false,
      })
      await srv.prepare()
    }).rejects.toThrow(/Could not find a production build in the/)
  })
})
