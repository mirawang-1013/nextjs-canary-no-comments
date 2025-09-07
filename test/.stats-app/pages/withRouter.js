import { withRouter } from 'next/router'

function useWithRouter(props) {
  return <div>I use withRouter</div>
}



export const getServerSideProps = () => {
  return {
    props: {},
  }
}

export default withRouter(useWithRouter)
