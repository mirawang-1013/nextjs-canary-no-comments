

export type ExperimentalPPRConfig = boolean | 'incremental'


export function checkIsAppPPREnabled(
  config: ExperimentalPPRConfig | undefined
): boolean {
  
  if (typeof config === 'undefined') return false

  
  if (typeof config === 'boolean') return config

  
  
  if (config === 'incremental') return true

  return false
}


export function checkIsRoutePPREnabled(
  config: ExperimentalPPRConfig | undefined,
  appConfig: {
    experimental_ppr?: boolean
  }
): boolean {
  
  if (typeof config === 'undefined') return false

  
  if (typeof config === 'boolean') return config

  
  
  if (config === 'incremental' && appConfig.experimental_ppr === true) {
    return true
  }

  return false
}
