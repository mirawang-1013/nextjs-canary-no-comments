




import { rename as fsRename, stat } from 'node:fs/promises'


export async function rename(
  source: string,
  target: string,
  windowsRetryTimeout: number | false = 60000 
): Promise<void> {
  if (source === target) {
    return 
  }

  if (process.platform === 'win32' && typeof windowsRetryTimeout === 'number') {
    
    
    
    
    await renameWithRetry(source, target, Date.now(), windowsRetryTimeout)
  } else {
    await fsRename(source, target)
  }
}

async function renameWithRetry(
  source: string,
  target: string,
  startTime: number,
  retryTimeout: number,
  attempt = 0
): Promise<void> {
  try {
    return await fsRename(source, target)
  } catch (error: any) {
    if (
      error.code !== 'EACCES' &&
      error.code !== 'EPERM' &&
      error.code !== 'EBUSY'
    ) {
      throw error 
    }

    if (Date.now() - startTime >= retryTimeout) {
      console.error(
        `[node.js fs] rename failed after ${attempt} retries with error: ${error}`
      )

      throw error 
    }

    if (attempt === 0) {
      let abortRetry = false
      try {
        const statTarget = await stat(target)
        if (!statTarget.isFile()) {
          abortRetry = true 
        }
      } catch (e) {
        
      }

      if (abortRetry) {
        throw error
      }
    }

    
    await timeout(Math.min(100, attempt * 10))

    
    return renameWithRetry(source, target, startTime, retryTimeout, attempt + 1)
  }
}

const timeout = (millis: number) =>
  new Promise((resolve) => setTimeout(resolve, millis))
