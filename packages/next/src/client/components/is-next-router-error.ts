import {
  isHTTPAccessFallbackError,
  type HTTPAccessFallbackError,
} from './http-access-fallback/http-access-fallback'
import { isRedirectError, type RedirectError } from './redirect-error'


export function isNextRouterError(
  error: unknown
): error is RedirectError | HTTPAccessFallbackError {
  return isRedirectError(error) || isHTTPAccessFallbackError(error)
}
