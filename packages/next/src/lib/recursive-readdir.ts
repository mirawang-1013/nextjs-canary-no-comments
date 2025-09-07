import fs from 'fs/promises'
import path from 'path'

type Filter = (pathname: string) => boolean

type Result = {
  directories: string[]
  pathnames: string[]
  links: string[]
}

export type RecursiveReadDirOptions = {
  
  pathnameFilter?: Filter

  
  ignoreFilter?: Filter

  
  ignorePartFilter?: Filter

  
  sortPathnames?: boolean

  
  relativePathnames?: boolean
}


export async function recursiveReadDir(
  rootDirectory: string,
  options: RecursiveReadDirOptions = {}
): Promise<string[]> {
  
  const {
    pathnameFilter,
    ignoreFilter,
    ignorePartFilter,
    sortPathnames = true,
    relativePathnames = true,
  } = options

  
  const pathnames: string[] = []

  
  const coerce = relativePathnames
    ? (pathname: string) => pathname.replace(rootDirectory, '')
    : (pathname: string) => pathname

  
  let directories: string[] = [rootDirectory]

  while (directories.length > 0) {
    
    const results = await Promise.all(
      directories.map(async (directory) => {
        const result: Result = { directories: [], pathnames: [], links: [] }

        try {
          const dir = await fs.readdir(directory, { withFileTypes: true })
          for (const file of dir) {
            
            if (ignorePartFilter && ignorePartFilter(file.name)) {
              continue
            }

            
            const absolutePathname = path.join(directory, file.name)

            
            if (ignoreFilter && ignoreFilter(absolutePathname)) {
              continue
            }

            
            
            if (file.isDirectory()) {
              result.directories.push(absolutePathname)
            } else if (file.isSymbolicLink()) {
              result.links.push(absolutePathname)
            } else if (!pathnameFilter || pathnameFilter(absolutePathname)) {
              result.pathnames.push(coerce(absolutePathname))
            }
          }
        } catch (err: any) {
          
          
          
          if (err.code !== 'ENOENT' || directory === rootDirectory) throw err

          
          return null
        }

        return result
      })
    )

    
    
    directories = []

    
    const links = []

    
    for (const result of results) {
      
      if (!result) continue

      
      directories.push(...result.directories)

      
      links.push(...result.links)

      
      pathnames.push(...result.pathnames)
    }

    
    if (links.length > 0) {
      const resolved = await Promise.all(
        links.map(async (absolutePathname) => {
          try {
            return await fs.stat(absolutePathname)
          } catch (err: any) {
            
            
            if (err.code !== 'ENOENT') throw err

            
            return null
          }
        })
      )

      for (let i = 0; i < links.length; i++) {
        const stats = resolved[i]

        
        if (!stats) continue

        
        
        const absolutePathname = links[i]

        if (stats.isDirectory()) {
          directories.push(absolutePathname)
        } else if (!pathnameFilter || pathnameFilter(absolutePathname)) {
          pathnames.push(coerce(absolutePathname))
        }
      }
    }
  }

  
  if (sortPathnames) {
    pathnames.sort()
  }

  return pathnames
}
