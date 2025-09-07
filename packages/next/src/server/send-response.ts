import type { BaseNextRequest, BaseNextResponse } from './base-http'
import { isNodeNextResponse } from './base-http/helpers'

import { pipeToNodeResponse } from './pipe-readable'
import { splitCookiesString } from './web/utils'


export async function sendResponse(
  req: BaseNextRequest,
  res: BaseNextResponse,
  response: Response,
  waitUntil?: Promise<unknown>
): Promise<void> {
  if (
    
    
    process.env.NEXT_RUNTIME !== 'edge' &&
    isNodeNextResponse(res)
  ) {
    
    res.statusCode = response.status
    res.statusMessage = response.statusText

    
    
    
    
    
    const headersWithMultipleValuesAllowed = [
      
      'set-cookie',
      'www-authenticate',
      'proxy-authenticate',
      'vary',
    ]

    
    response.headers?.forEach((value, name) => {
      
      if (name.toLowerCase() === 'x-middleware-set-cookie') {
        return
      }

      
      if (name.toLowerCase() === 'set-cookie') {
        
        for (const cookie of splitCookiesString(value)) {
          res.appendHeader(name, cookie)
        }
      } else {
        
        
        const isHeaderPresent = typeof res.getHeader(name) !== 'undefined'
        if (
          headersWithMultipleValuesAllowed.includes(name.toLowerCase()) ||
          !isHeaderPresent
        ) {
          res.appendHeader(name, value)
        }
      }
    })

    

    const { originalResponse } = res

    
    if (response.body && req.method !== 'HEAD') {
      await pipeToNodeResponse(response.body, originalResponse, waitUntil)
    } else {
      originalResponse.end()
    }
  }
}
