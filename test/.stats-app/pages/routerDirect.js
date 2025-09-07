
import Router from 'next/router'

function routerDirect(props) {
  return <div>I import the router directly</div>
}



export const getServerSideProps = () => {
  return {
    props: {},
  }
}

export default routerDirect
