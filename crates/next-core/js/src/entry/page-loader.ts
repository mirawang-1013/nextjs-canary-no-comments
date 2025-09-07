


declare const PAGE_PATH: string

  
;(window.__NEXT_P = window.__NEXT_P || []).push([
  PAGE_PATH,
  () => {
    return require('PAGE')
  },
])

if (module.hot) {
  
  module.hot.dispose(function () {
    window.__NEXT_P.push([PAGE_PATH])
  })
}
