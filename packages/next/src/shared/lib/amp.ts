import React from 'react'
import { AmpStateContext } from './amp-context.shared-runtime'
import { isInAmpMode } from './amp-mode'

export function useAmp(): boolean {
  
  return isInAmpMode(React.useContext(AmpStateContext))
}
