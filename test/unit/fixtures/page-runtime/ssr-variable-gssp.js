export default function Nodejs() {
  return 'nodejs'
}


export const getServerSideProps = async () => {
  return { props: {} }
}

export const config = {
  runtime: 'experimental-edge',
}
