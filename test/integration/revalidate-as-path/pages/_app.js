import { useRouter } from 'next/router'

export default function App({ Component, pageProps }) {
  
  
  console.log(`asPath: ${useRouter().asPath}`)
  return <Component {...pageProps} />
}
