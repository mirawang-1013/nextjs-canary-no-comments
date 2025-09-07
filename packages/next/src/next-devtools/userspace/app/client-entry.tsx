import React from 'react'
import DefaultGlobalError from '../../../client/components/builtin/global-error'
import { AppDevOverlayErrorBoundary } from './app-dev-overlay-error-boundary'



export function RootLevelDevOverlayElement({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <AppDevOverlayErrorBoundary globalError={[DefaultGlobalError, null]}>
      {children}
    </AppDevOverlayErrorBoundary>
  )
}
