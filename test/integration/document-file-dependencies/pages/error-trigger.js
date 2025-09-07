function ErrorTrigger() {
  return <div>error-trigger</div>
}

ErrorTrigger.getInitialProps = () => {
  throw new Error('Intentional Error')

  
  return {}
}

export default ErrorTrigger
