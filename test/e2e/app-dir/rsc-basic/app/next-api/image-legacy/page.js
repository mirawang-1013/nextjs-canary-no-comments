import NextImage from 'next/legacy/image'
import src from '../../../public/test.jpg'


const Page = () => {
  return <NextImage id="myimg" src={src} />
}

export default Page
