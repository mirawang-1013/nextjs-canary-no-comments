
if (process.env.NODE_ENV === 'development') {
  const measureName = 'Client Instrumentation Hook'
  const startTime = performance.now()
  
  module.exports = require('private-next-instrumentation-client')
  const endTime = performance.now()
  const duration = endTime - startTime

  
  
  
  const THRESHOLD = 16
  if (duration > THRESHOLD) {
    console.log(
      `[${measureName}] Slow execution detected: ${duration.toFixed(0)}ms (Note: Code download overhead is not included in this measurement)`
    )
  }
} else {
  
  module.exports = require('private-next-instrumentation-client')
}
