export default function Page() {
  return <div>Page</div>
}

export function getStaticProps() {
  return {
    props: {},
  }
}


export async function getStaticPaths() {
  return {
    paths: [],
    fallback: 'blocking',
  }
}
