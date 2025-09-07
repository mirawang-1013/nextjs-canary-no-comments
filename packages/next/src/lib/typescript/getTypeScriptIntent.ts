import { existsSync, promises as fs } from 'fs'
import path from 'path'
import { recursiveReadDir } from '../recursive-readdir'

export type TypeScriptIntent = { firstTimeSetup: boolean }

export async function getTypeScriptIntent(
  baseDir: string,
  intentDirs: string[],
  tsconfigPath: string
): Promise<TypeScriptIntent | false> {
  const resolvedTsConfigPath = path.join(baseDir, tsconfigPath)

  
  
  const hasTypeScriptConfiguration = existsSync(resolvedTsConfigPath)
  if (hasTypeScriptConfiguration) {
    const content = await fs
      .readFile(resolvedTsConfigPath, { encoding: 'utf8' })
      .then(
        (txt) => txt.trim(),
        () => null
      )
    return { firstTimeSetup: content === '' || content === '{}' }
  }

  
  
  
  
  const tsFilesRegex = /.*\.(ts|tsx)$/
  const excludedRegex = /(node_modules|.*\.d\.ts$)/
  for (const dir of intentDirs) {
    const typescriptFiles = await recursiveReadDir(dir, {
      pathnameFilter: (name) => tsFilesRegex.test(name),
      ignoreFilter: (name) => excludedRegex.test(name),
    })
    if (typescriptFiles.length) {
      return { firstTimeSetup: true }
    }
  }

  return false
}
