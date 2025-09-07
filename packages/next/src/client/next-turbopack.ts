


import '../lib/require-instrumentation-client'


import { initialize, version, router, emitter, hydrate } from './'

import { displayContent } from './dev/fouc'

window.next = {
  version,
  turbopack: true,
  
  get router() {
    return router
  },
  emitter,
}
;(self as any).__next_set_public_path__ = () => {}
;(self as any).__webpack_hash__ = ''


declare let __turbopack_load__: any

initialize({})
  .then(() => {
    
    ;(self as any).__turbopack_load_page_chunks__ = (
      page: string,
      chunksData: any
    ) => {
      const chunkPromises = chunksData.map((c: unknown) =>
        __turbopack_load__(c)
      )

      Promise.all(chunkPromises).catch((err) =>
        console.error('failed to load chunks for page ' + page, err)
      )
    }

    return hydrate({ beforeRender: displayContent })
  })
  .catch((err) => {
    console.error('Error was not caught', err)
  })
