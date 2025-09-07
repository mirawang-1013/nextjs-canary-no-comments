import { promises as fs } from 'fs'
import path from 'path'
import * as Log from '../../build/output/log'
import isError from '../../lib/is-error'


function isDirectory(
  
  filePath: string
): Promise<boolean> {
  return fs
    .stat(filePath)
    .then((stat) => stat.isDirectory())
    .catch((error) => {
      if (
        isError(error) &&
        (error.code === 'ENOENT' || error.code === 'ENOTDIR')
      ) {
        return false
      }
      throw error
    })
}

export async function writeOutputFile(
  
  outputFile: string,
  
  outputData: string
): Promise<void> {
  const filePath = path.resolve(process.cwd(), outputFile)

  if (await isDirectory(filePath)) {
    Log.error(
      `Cannot write to output file path, it is a directory: ${filePath}`
    )
  } else {
    try {
      await fs.mkdir(path.dirname(filePath), { recursive: true })
      await fs.writeFile(filePath, outputData)
      Log.info(`The output file has been created: ${filePath}`)
    } catch (err) {
      Log.error(`There was a problem writing the output file: ${filePath}`)
      console.error(err)
    }
  }
}
