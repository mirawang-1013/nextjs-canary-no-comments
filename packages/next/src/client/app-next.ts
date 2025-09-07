

import './app-webpack'
import { appBootstrap } from './app-bootstrap'

const instrumentationHooks =
  
  require('../lib/require-instrumentation-client')

appBootstrap((assetPrefix) => {
  const { hydrate } = require('./app-index') as typeof import('./app-index')
  
  
  require('next/dist/client/components/app-router')
  
  require('next/dist/client/components/layout-router')
  hydrate(instrumentationHooks, assetPrefix)
})
