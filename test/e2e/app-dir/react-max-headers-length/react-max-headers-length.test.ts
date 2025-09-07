import { nextTestSetup } from 'e2e-utils'

const LINK_HEADER_SIZE = 111


function calculateMinHeaderLength(maxLength) {
  const averageHeaderSize = LINK_HEADER_SIZE + 2
  return Math.floor(maxLength / averageHeaderSize) * averageHeaderSize - 2
}

describe('react-max-headers-length', () => {
  describe.each([0, 400, undefined, 10000])(
    'reactMaxHeadersLength = %s',
    (reactMaxHeadersLength) => {
      const env: Record<string, string> = {}
      if (typeof reactMaxHeadersLength === 'number') {
        env.TEST_REACT_MAX_HEADERS_LENGTH = reactMaxHeadersLength.toString()
      }

      const { next } = nextTestSetup({ files: __dirname, env })

      it('should respect reactMaxHeadersLength', async () => {
        const res = await next.fetch('/')
        expect(res.status).toBe(200)

        
        
        
        const header = res.headers.get('Link')
        if (reactMaxHeadersLength === undefined) {
          
          expect(header).not.toBeNull()
          expect(header).toBeString()

          expect(header.length).toBeGreaterThanOrEqual(
            calculateMinHeaderLength(6000)
          )
          expect(header.length).toBeLessThanOrEqual(6000)
        } else if (reactMaxHeadersLength === 0) {
          
          expect(header).toBeNull()
        } else if (typeof reactMaxHeadersLength === 'number') {
          
          
          expect(header).not.toBeNull()
          expect(header).toBeString()

          expect(header.length).toBeGreaterThanOrEqual(
            calculateMinHeaderLength(reactMaxHeadersLength)
          )
          expect(header.length).toBeLessThanOrEqual(reactMaxHeadersLength)
        }
      })
    }
  )
})
