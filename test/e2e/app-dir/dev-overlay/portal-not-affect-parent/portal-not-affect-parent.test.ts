import { nextTestSetup } from 'e2e-utils'

describe('dev-overlay - portal-not-affect-parent', () => {
  const { next } = nextTestSetup({
    files: __dirname,
  })

  it('should not affect parent display', async () => {
    const browser = await next.browser('/')
    const rect = await browser.eval(
      
      `document.querySelector('#div2').getBoundingClientRect()`
    )
    
    
    
    
    

    
    
    expect(rect.x).toBe(200)
  })
})
