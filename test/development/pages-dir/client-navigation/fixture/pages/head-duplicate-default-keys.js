import React from 'react'
import Head from 'next/head'

export default () => (
  <div>
    <Head>
      {}
      <meta charSet="utf-8" key="charSet" />
      {}
      <meta charSet="iso-8859-5" key="charSet" />
      {}
      <meta name="viewport" content="width=500" key="viewport" />
    </Head>
    <Head>
      {}
      <meta charSet="iso-8859-1" key="charSet" />
    </Head>
    <h1>Meta tags with same keys as default get deduped</h1>
  </div>
)
