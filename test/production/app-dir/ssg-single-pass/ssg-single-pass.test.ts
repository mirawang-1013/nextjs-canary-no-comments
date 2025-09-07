import { nextTestSetup } from 'e2e-utils'
import { retry } from 'next-test-utils'

describe('ssg-single-pass', () => {
  const { next, skipped } = nextTestSetup({
    skipDeployment: true,
    files: __dirname,
  })

  if (skipped) {
    return
  }

  it('should only render the page once during build', async () => {
    expect(next.cliOutput).toIncludeRepeated('home page rendered', 1)
  })

  it('should only render the page once during an ISR revalidation', async () => {
    let logOccurrences = next.cliOutput.split('home page rendered').length - 1
    expect(logOccurrences).toBe(1)
    logOccurrences = 0
    const browser = await next.browser('/')
    const initialRandomNumber = await browser
      .elementById('random-number')
      .text()
    expect(initialRandomNumber).toMatch(/\d+/)
    
    
    const outputIndex = next.cliOutput.length

    
    const response = await (await next.fetch('/revalidate')).json()
    expect(response.success).toBe(true)

    await retry(async () => {
      
      browser.refresh()

      const newRandomNumber = await browser.elementById('random-number').text()
      expect(newRandomNumber).toMatch(/\d+/)
      expect(newRandomNumber).not.toBe(initialRandomNumber)

      expect(next.cliOutput.slice(outputIndex)).toIncludeRepeated(
        'home page rendered',
        1
      )
    })
  })
})
