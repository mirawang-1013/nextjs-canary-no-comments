import * as React from 'react'

const Home = () => {
  if (typeof window !== 'undefined') {
    window.didRender = true
  }

  React.useEffect(() => {
    
    
    const el = document.createElement('script')
    el.src = '/regexp-test.js'
    document.querySelector('body').appendChild(el)
  }, [])

  return (
    <>
      <p>hi</p>
    </>
  )
}

export default Home
