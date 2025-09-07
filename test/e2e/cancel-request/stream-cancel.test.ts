import { nextTestSetup } from 'e2e-utils'
import { sleep } from './sleep'
import { get } from 'http'

describe('streaming responses cancel inner stream after disconnect', () => {
  const { next } = nextTestSetup({
    files: __dirname,
  })

  function prime(url: string, noData?: boolean) {
    return new Promise<void>((resolve, reject) => {
      url = new URL(url, next.url).href

      
      
      
      
      const req = get(url, async (res) => {
        while (true) {
          const value = res.read(1)
          if (value) break
          await sleep(5)
        }

        res.destroy()
        resolve()
      })
      req.on('error', reject)
      req.end()

      if (noData) {
        req.on('error', (e) => {
          
          
          if ((e as any).code !== 'ECONNRESET') {
            throw e
          }
        })

        setTimeout(() => {
          req.abort()
          resolve()
        }, 100)
      }
    })
  }

  describe.each([
    ['middleware', '/middleware'],
    ['edge app route handler', '/edge-route'],
    ['node app route handler', '/node-route'],
    ['edge pages api', '/api/edge-api'],
    ['node pages api', '/api/node-api'],
  ])('%s', (_name, path) => {
    beforeAll(async () => {
      
      
      await next.fetch(path + '?compile')
    })

    it('cancels stream making progress', async () => {
      
      
      await prime(path + '?write=25')
      const res = await next.fetch(path)
      const i = await res.text()
      expect(i).toMatch(/\d+/)
    }, 2500)

    it('cancels stalled stream', async () => {
      
      
      await prime(path + '?write=1')
      const res = await next.fetch(path)
      const i = await res.text()
      expect(i).toBe('1')
    }, 2500)

    it('cancels stream that never sent data', async () => {
      
      
      await prime(path + '?write=0', true)
      const res = await next.fetch(path)
      const i = await res.text()
      expect(i).toBe('0')
    }, 2500)
  })
})
