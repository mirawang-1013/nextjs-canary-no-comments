import Script from 'next/script'

const Page = () => (
  <>
    <p>testing next/dynamic size</p>
    <Script dangerouslySetInnerHTML={{ __html: `console.log("hello")` }} />
  </>
)



export const getServerSideProps = () => {
  return {
    props: {},
  }
}

export default Page
