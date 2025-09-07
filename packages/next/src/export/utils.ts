import type { NextConfigComplete } from '../server/config-shared'

export function hasCustomExportOutput(config: NextConfigComplete) {
  
  
  
  
  
  
  
  
  
  return config.output === 'export' && config.distDir !== '.next'
}
