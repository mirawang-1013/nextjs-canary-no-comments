


import { getDeploymentIdQueryOrEmptyString } from '../build/deployment-id'
import { encodeURIPath } from '../shared/lib/encode-uri-path'

declare const __webpack_require__: any



if (process.env.NEXT_DEPLOYMENT_ID) {
  const suffix = getDeploymentIdQueryOrEmptyString()
  
  const getChunkScriptFilename = __webpack_require__.u
  
  __webpack_require__.u = (...args: any[]) =>
    
    
    encodeURIPath(getChunkScriptFilename(...args)) + suffix

  
  const getChunkCssFilename = __webpack_require__.k
  
  __webpack_require__.k = (...args: any[]) =>
    getChunkCssFilename(...args) + suffix

  
  const getMiniCssFilename = __webpack_require__.miniCssF
  
  __webpack_require__.miniCssF = (...args: any[]) =>
    getMiniCssFilename(...args) + suffix
} else {
  
  const getChunkScriptFilename = __webpack_require__.u
  
  __webpack_require__.u = (...args: any[]) =>
    
    
    encodeURIPath(getChunkScriptFilename(...args))

  
  

  
  
}

export {}
