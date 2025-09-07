import App from 'next/app'

function MyApp({ Component, pageProps, extraProp }) {
  return <Component {...pageProps} extraProp={extraProp} />
}





MyApp.getInitialProps = async (appContext) => {
  
  const appProps = await App.getInitialProps(appContext)

  return { ...appProps, extraProp: 'Hi There' }
}

export default MyApp
