import { nextTestSetup } from 'e2e-utils'

describe('cache-components PPR bot static generation bypass', () => {
  const { next } = nextTestSetup({
    files: __dirname,
  })

  it('should bypass static generation for DOM bot requests to avoid SSG_BAILOUT', async () => {
    const res = await next.fetch('/foo', {
      headers: {
        'user-agent': 'Googlebot',
      },
    })
    
    
    
    expect(res.status).toBe(200)

    
    const html = await res.text()

    
    
    expect(html).toContain('\\"children\\":\\"foo\\"')

    
    expect(html).toMatch(/\\"children\\":0\.\d+/)

    
    
  })
})
