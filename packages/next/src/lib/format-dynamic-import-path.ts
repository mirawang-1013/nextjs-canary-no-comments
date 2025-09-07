import path from 'path'
import { pathToFileURL } from 'url'


export const formatDynamicImportPath = (dir: string, filePath: string) => {
  const absoluteFilePath = path.isAbsolute(filePath)
    ? filePath
    : path.join(dir, filePath)
  const formattedFilePath = pathToFileURL(absoluteFilePath).toString()

  return formattedFilePath
}
