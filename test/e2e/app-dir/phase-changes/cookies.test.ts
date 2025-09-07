
import { nextTestSetup } from 'e2e-utils'
import { retry } from 'next-test-utils'

describe('setting cookies', () => {
  const { next, isNextDeploy, skipped } = nextTestSetup({
    files: __dirname,
  })

  if (skipped) return

  let currentCliOutputIndex = 0
  beforeEach(() => {
    resetCliOutput()
  })

  const getCliOutput = () => {
    if (next.cliOutput.length < currentCliOutputIndex) {
      
      currentCliOutputIndex = 0
    }
    return next.cliOutput.slice(currentCliOutputIndex)
  }

  const resetCliOutput = () => {
    currentCliOutputIndex = next.cliOutput.length
  }

  const EXPECTED_ERROR =
    /Cookies can only be modified in a Server Action or Route Handler\./

  const EXPECTED_ERROR_IN_AFTER =
    /An error occurred in a function passed to `after\(\)`: .+?: Cookies can only be modified in a Server Action or Route Handler\./

  describe('stops cookie mutations when changing phases', () => {
    it('from an action to a page render', async () => {
      const path = '/cookies/action-to-render'
      const session = await next.browser(path)

      const timestamp1 = await session.elementById('timestamp').text()
      
      expect(await session.elementById('canSetCookies').text()).toEqual('false')
      if (!isNextDeploy) {
        expect(getCliOutput()).toMatch(EXPECTED_ERROR)
      }
      
      expect(await session.eval('document.cookie')).not.toInclude(
        'illegalCookie'
      )

      resetCliOutput()
      
      await session.elementByCss('[type="submit"]').click()
      
      await retry(async () => {
        const timestamp2 = await session.elementById('timestamp').text()
        expect(timestamp2).not.toEqual(timestamp1)
      })

      
      expect(await session.elementById('canSetCookies').text()).toEqual('false')
      if (!isNextDeploy) {
        expect(getCliOutput()).toMatch(EXPECTED_ERROR)
      }

      
      expect(await session.eval('document.cookie')).not.toInclude(
        'illegalCookie'
      )
    })

    
    
    if (!isNextDeploy) {
      it('from an action to after via closure', async () => {
        const path = '/cookies/action-to-after/via-closure'
        const session = await next.browser(path)

        
        await session.elementByCss('[type="submit"]').click()
        await retry(async () => {
          
          expect(getCliOutput()).toMatch(EXPECTED_ERROR_IN_AFTER)
        })

        
        expect(await session.eval('document.cookie')).not.toInclude(
          'illegalCookie'
        )
      })

      it('from a route handler to after via closure', async () => {
        const path = '/cookies/route-handler-to-after/via-closure'
        const response = await next.fetch(path, { method: 'POST' })
        await response.text()
        expect(response.status).toBe(200)

        
        expect(response.headers.get('set-cookie')).toBe(null)

        
        await retry(async () => {
          expect(getCliOutput()).toMatch(EXPECTED_ERROR_IN_AFTER)
        })
      })

      it('from middleware to after via closure', async () => {
        const path = '/cookies/middleware-to-after/via-closure'
        const response = await next.fetch(path)
        await response.text()
        expect(response.status).toBe(200)

        
        expect(response.headers.get('set-cookie')).toBe(null)

        
        await retry(async () => {
          expect(getCliOutput()).toMatch(EXPECTED_ERROR_IN_AFTER)
        })
      })
    }
  })
})
