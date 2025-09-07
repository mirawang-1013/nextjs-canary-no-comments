import { after } from 'next/server'
import { cliLog } from '../../../utils/log'

export async function getStaticProps() {
  after(() => {
    cliLog({
      source: '[pages-dir] /pages-dir/invalid-in-gsp',
    })
  })
  return { props: {} }
}


export function getStaticPaths() {
  return {
    paths: [],
    fallback: 'blocking',
  }
}

export default function Page() {
  return <div>Invalid in getStaticProps</div>
}
