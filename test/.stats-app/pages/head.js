import Head from 'next/head'

const Page = () => (
  <>
    <Head>
      <title>hello world</title>
    </Head>

    <p>testing next/head size</p>
  </>
)



export const getServerSideProps = () => {
  return {
    props: {},
  }
}

export default Page
