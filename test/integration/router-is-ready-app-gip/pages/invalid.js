import { useRouter } from 'next/router'

export default function Page(props) {
  
  const router = useRouter()

  

  return (
    <>
      <p id="invalid">invalid page</p>
      <p id="props">{JSON.stringify(props)}</p>
    </>
  )
}
