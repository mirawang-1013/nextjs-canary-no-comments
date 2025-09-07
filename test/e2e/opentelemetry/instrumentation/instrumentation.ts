export async function register() {
  const { register: registerForTest } = await import('./instrumentation-test')

  if (process.env.__NEXT_TEST_MODE) {
    registerForTest()
  } else if (process.env.NEXT_RUNTIME === 'nodejs') {
    
    
    require('./instrumentation-node').register()
  }
}
