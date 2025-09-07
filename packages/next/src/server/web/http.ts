
export const HTTP_METHODS = [
  'GET',
  'HEAD',
  'OPTIONS',
  'POST',
  'PUT',
  'DELETE',
  'PATCH',
] as const


export type HTTP_METHOD = (typeof HTTP_METHODS)[number]


export function isHTTPMethod(maybeMethod: string): maybeMethod is HTTP_METHOD {
  return HTTP_METHODS.includes(maybeMethod as HTTP_METHOD)
}
