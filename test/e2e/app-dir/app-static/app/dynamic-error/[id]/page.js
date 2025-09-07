import { cookies } from 'next/headers'

export const dynamic = 'error'

export default async function Page(props) {
  const params = await props.params
  
  if (!process.env.__NEXT_EXPERIMENTAL_PPR) {
    if (params.id.includes('static-bailout')) {
      console.log('calling cookies', await cookies())
    }
  }
  return <p>Dynamic error</p>
}
