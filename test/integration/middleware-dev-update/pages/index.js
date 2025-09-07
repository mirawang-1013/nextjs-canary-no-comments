export default (props) => <div id="from-middleware">{props.fromMiddleware}</div>

export async function getServerSideProps({ req, res }) {
  return {
    props: {
      fromMiddleware:
        
        
        req.headers['x-from-middleware'] ||
        res.getHeader('x-from-middleware') ||
        null,
    },
  }
}
