import Image from 'next/image'
import logo from './nextjs.png'

function ImagePage(props) {
  return (
    <>
      <h1>next/image example</h1>
      <Image src={logo} placeholder="blur" />
    </>
  )
}



export const getServerSideProps = () => {
  return {
    props: {},
  }
}

export default ImagePage
