
export function getPathnameFromAbsolutePath(absolutePath: string) {
  
  let appDir = '/app/'
  if (!absolutePath.includes(appDir)) {
    appDir = '\\app\\'
  }
  const [, ...parts] = absolutePath.split(appDir)
  const relativePath = appDir[0] + parts.join(appDir)

  
  const pathname = relativePath.split('.').slice(0, -1).join('.')
  return pathname
}
