import { normalizePathSep } from './normalize-path-sep'


export function removePagePathTail(
  pagePath: string,
  options: {
    extensions: ReadonlyArray<string>
    keepIndex?: boolean
  }
) {
  pagePath = normalizePathSep(pagePath).replace(
    new RegExp(`\\.+(?:${options.extensions.join('|')})$`),
    ''
  )

  if (options.keepIndex !== true) {
    pagePath = pagePath.replace(/\/index$/, '') || '/'
  }

  return pagePath
}
