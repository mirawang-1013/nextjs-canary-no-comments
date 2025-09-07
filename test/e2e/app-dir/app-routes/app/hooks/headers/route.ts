import { headers } from 'next/headers'
import { getRequestMeta, withRequestMeta } from '../../../helpers'

export async function GET() {
  const h = await headers()

  
  const meta = getRequestMeta(h)

  return new Response(null, {
    status: 200,
    headers: withRequestMeta(meta),
  })
}
