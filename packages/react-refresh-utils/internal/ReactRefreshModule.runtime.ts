import type { RefreshRuntimeGlobals } from '../runtime'

declare const self: Window & RefreshRuntimeGlobals

type Dictionary = { [key: string]: unknown }
declare const __webpack_module__: {
  id: string
  exports: unknown
  hot: {
    accept: () => void
    dispose: (onDispose: (data: Dictionary) => void) => void
    invalidate: () => void
    data?: Dictionary
  }
}



export default function () {
  
  ;(function () {
    
    
    
    if (
      typeof self !== 'undefined' &&
      
      '$RefreshHelpers$' in self
    ) {
      
      var currentExports = __webpack_module__.exports
      
      var prevSignature: unknown[] | null =
        __webpack_module__.hot.data?.prevSignature ?? null

      
      
      self.$RefreshHelpers$.registerExportsForReactRefresh(
        currentExports,
        __webpack_module__.id
      )

      
      
      if (self.$RefreshHelpers$.isReactRefreshBoundary(currentExports)) {
        
        
        __webpack_module__.hot.dispose(function (data) {
          data.prevSignature =
            self.$RefreshHelpers$.getRefreshBoundarySignature(currentExports)
        })
        
        
        
        global.importMeta.webpackHot.accept()

        
        
        
        if (prevSignature !== null) {
          
          
          
          
          
          
          
          if (
            self.$RefreshHelpers$.shouldInvalidateReactRefreshBoundary(
              prevSignature,
              self.$RefreshHelpers$.getRefreshBoundarySignature(currentExports)
            )
          ) {
            __webpack_module__.hot.invalidate()
          } else {
            self.$RefreshHelpers$.scheduleUpdate()
          }
        }
      } else {
        
        
        
        
        var isNoLongerABoundary = prevSignature !== null
        if (isNoLongerABoundary) {
          __webpack_module__.hot.invalidate()
        }
      }
    }
  })()
}
