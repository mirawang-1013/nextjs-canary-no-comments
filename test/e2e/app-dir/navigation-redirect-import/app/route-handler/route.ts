import { redirect } from 'next/navigation'


console.log({ redirect })

export function GET() {
  return new Response('hello world')
}
