
import ClientComp from './client-component'
import { headers } from 'next/headers'

export default async function Page() {
  
  await headers()
  return <ClientComp />
}
