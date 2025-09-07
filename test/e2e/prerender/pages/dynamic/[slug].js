import Link from 'next/link'

export async function getStaticProps({ params: { slug } }) {
  return {
    props: { slug },
  }
}

export async function getStaticPaths() {
  return {
    paths: [{ params: { slug: '[first]' } }, '/dynamic/[second]'],
    fallback: false,
  }
}

export default ({ slug }) => {
  
  
  return (
    <>
      <p id="param">Hi {slug}!</p>{' '}
      <Link href="/" id="home">
        to home
      </Link>
    </>
  )
}
