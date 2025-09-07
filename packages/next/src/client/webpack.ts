
declare const __webpack_require__: any

declare let __webpack_public_path__: string

import { getDeploymentIdQueryOrEmptyString } from '../build/deployment-id'



if (process.env.NEXT_DEPLOYMENT_ID) {
  const suffix = getDeploymentIdQueryOrEmptyString()
  
  const getChunkScriptFilename = __webpack_require__.u
  
  __webpack_require__.u = (...args: any[]) =>
    
    
    getChunkScriptFilename(...args) + suffix

  
  const getChunkCssFilename = __webpack_require__.k
  
  __webpack_require__.k = (...args: any[]) =>
    getChunkCssFilename(...args) + suffix

  
  const getMiniCssFilename = __webpack_require__.miniCssF
  
  __webpack_require__.miniCssF = (...args: any[]) =>
    getMiniCssFilename(...args) + suffix
}


;(self as any).__next_set_public_path__ = (path: string) => {
  
  __webpack_public_path__ = path
}

export {}
