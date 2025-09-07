import os from 'os'
import path from 'path'
import { promises as fs } from 'fs'

export async function writeAppTypeDeclarations({
  baseDir,
  distDir,
  imageImportsEnabled,
  hasPagesDir,
  hasAppDir,
}: {
  baseDir: string
  distDir: string
  imageImportsEnabled: boolean
  hasPagesDir: boolean
  hasAppDir: boolean
}): Promise<void> {
  
  const appTypeDeclarations = path.join(baseDir, 'next-env.d.ts')

  
  let eol = os.EOL
  let currentContent: string | undefined

  try {
    currentContent = await fs.readFile(appTypeDeclarations, 'utf8')
    
    const lf = currentContent.indexOf('\n',  1)

    if (lf !== -1) {
      if (currentContent[lf - 1] === '\r') {
        eol = '\r\n'
      } else {
        eol = '\n'
      }
    }
  } catch {}

  
  const directives: string[] = [
    
    '/// <reference types="next" />',
  ]

  if (imageImportsEnabled) {
    directives.push('/// <reference types="next/image-types/global" />')
  }

  if (hasAppDir && hasPagesDir) {
    directives.push(
      '/// <reference types="next/navigation-types/compat/navigation" />'
    )
  }

  const routeTypesPath = path.posix.join(
    distDir.replaceAll(path.win32.sep, path.posix.sep),
    'types/routes.d.ts'
  )

  
  const routeTypesPathPosix = routeTypesPath
    .split(path.sep)
    .join(path.posix.sep)

  
  directives.push(`import "./${routeTypesPathPosix}";`)

  
  directives.push(
    '',
    '// NOTE: This file should not be edited',
    `// see https://nextjs.org/docs/${hasAppDir ? 'app' : 'pages'}/api-reference/config/typescript for more information.`
  )

  const content = directives.join(eol) + eol

  
  if (currentContent === content) {
    return
  }
  await fs.writeFile(appTypeDeclarations, content)
}
