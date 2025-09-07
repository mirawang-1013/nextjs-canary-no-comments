'use strict'
;(() => {
  var exports = {}
  exports.id = 829
  exports.ids = [829]
  exports.modules = {
     354:  (
      __unused_webpack_module,
      __webpack_exports__,
      __webpack_require__
    ) => {
      
      __webpack_require__.r(__webpack_exports__)

      
      __webpack_require__.d(__webpack_exports__, {
        default: () =>  handler,
      }) 

      const promises_namespaceObject = require('fs/promises') 
      
      const users = [
        {
          id: 1,
        },
        {
          id: 2,
        },
        {
          id: 3,
        },
      ]
      async function handler(_req, res) {
        const hello = await (0, promises_namespaceObject.readFile)(
          __dirname + '/hello.txt',
          'utf-8'
        )
        return hello
      }

      
    },
  }
  
  var __webpack_require__ = require('./webpack-api-runtime.js')
  __webpack_require__.C(exports)
  var __webpack_exec__ = (moduleId) =>
    __webpack_require__((__webpack_require__.s = moduleId))
  var __webpack_exports__ = __webpack_exec__(354)
  module.exports = __webpack_exports__
})()
