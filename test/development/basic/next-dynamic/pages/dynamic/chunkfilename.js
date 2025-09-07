import dynamic from 'next/dynamic'

const Hello = dynamic(
  import(
     '../../components/hello-chunkfilename'
  )
)

export default Hello
