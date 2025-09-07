'use client'

export default function Page() {
  
  if (process.env.NODE_ENV === 'development') {
    innerFunction()
  }
  return <p>Hello Source Maps</p>
}

function innerFunction() {
  innerArrowFunction()
}

const innerArrowFunction = () => {
  require('../separate-file')
}
