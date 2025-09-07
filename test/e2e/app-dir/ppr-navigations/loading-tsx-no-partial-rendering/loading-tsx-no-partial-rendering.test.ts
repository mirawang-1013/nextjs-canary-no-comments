import { createNext } from 'e2e-utils'
import { findPort } from 'next-test-utils'
import { createTestDataServer } from 'test-data-service/writer'
import { createTestLog } from 'test-log'

describe('loading-tsx-no-partial-rendering', () => {
  if ((global as any).isNextDev || (global as any).isNextDeploy) {
    
    
    test('should skip dev & deploy', () => {})
    return
  }

  let server
  let next
  afterEach(async () => {
    await next?.destroy()
    server?.close()
  })

  test('when PPR is enabled, loading.tsx boundaries do not cause a partial prefetch', async () => {
    const TestLog = createTestLog()
    let pendingRequests = new Map()
    server = createTestDataServer(async (key, res) => {
      TestLog.log('REQUEST: ' + key)
      if (pendingRequests.has(key)) {
        throw new Error('Request already pending for ' + key)
      }
      pendingRequests.set(key, res)
    })
    const port = await findPort()
    server.listen(port)
    next = await createNext({
      files: __dirname,
      env: { TEST_DATA_SERVICE_URL: `http://localhost:${port}` },
    })

    
    TestLog.assert([])

    const browser = await next.browser('/start')

    
    const input = await browser.elementByCss('input')
    await input.fill('/yay')

    
    
    const link = await browser.elementByCss('a')
    expect(await link.getAttribute('href')).toBe('/yay')

    
    
    
    
    await TestLog.waitFor(['REQUEST: yay [static]'])

    
    await link.click()

    
    
    
    
    
    TestLog.assert([])

    
    pendingRequests.get('yay [static]').resolve()

    
    await browser.elementById('static')
    const container = await browser.elementById('container')
    expect(await container.innerHTML()).toEqual(
      'Loading dynamic...<div id="static">yay [static]</div>'
    )

    
    TestLog.assert(['REQUEST: yay [dynamic]'])

    
    pendingRequests.get('yay [dynamic]').resolve()
    await browser.elementById('dynamic')
    expect(await container.innerHTML()).toEqual(
      '<div id="dynamic">yay [dynamic]</div><div id="static">yay [static]</div>'
    )

    
    
    
    
    await browser.elementById('trigger-bad-suspense-fallback').click()
    const loading = await browser.elementById('loading-tsx')
    expect(await loading.innerHTML()).toEqual('Loading [inner loading.tsx]...')
  })
})
