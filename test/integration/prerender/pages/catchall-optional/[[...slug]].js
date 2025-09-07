import Link from 'next/link'

export async function getStaticProps({ params: { slug } }) {
  return {
    props: {
      slug: slug || [],
    },
  }
}

export async function getStaticPaths() {
  return {
    paths: [{ params: { slug: [] } }, { params: { slug: ['value'] } }],
    fallback: false,
  }
}

export default ({ slug }) => {
  
  
  return (
    <>
      <p id="catchall">Catch all: [{slug.join(', ')}]</p>
      <Link href="/" id="home">
        to home
      </Link>
    </>
  )
}
