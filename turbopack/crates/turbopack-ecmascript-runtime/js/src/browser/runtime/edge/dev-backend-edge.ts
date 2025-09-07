





let DEV_BACKEND: DevRuntimeBackend
;(() => {
  DEV_BACKEND = {
    restart: () => {
      throw new Error('restart is not supported')
    },
  }
})()

function _eval(_: EcmascriptModuleEntry) {
  throw new Error('HMR evaluation is not implemented on this backend')
}
