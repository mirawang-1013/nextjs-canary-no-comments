import React from 'react'


if ('window' in global) {
  throw Error('example runtime error')
}

const Page = () => {
  return <div>client-react-dev-overlay</div>
}

export default Page
