import App from 'next/app'
import { setConfig } from '../lib/config'

setConfig({ hello: 'world' })

function MyApp({ Component, pageProps }) {
  return <Component {...pageProps} />
}

MyApp.getInitialProps = async (appContext) => {
  
  const appProps = await App.getInitialProps(appContext)

  return { ...appProps }
}

export default MyApp
