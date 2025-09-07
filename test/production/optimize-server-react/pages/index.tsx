import { useEffect } from 'react'

export default function Page() {
  useEffect(() => {
    console.log('use-effect-call-log')
  }, [])
  return <p>hello world</p>
}


export function getServerSideProps() {
  return { props: {} }
}
