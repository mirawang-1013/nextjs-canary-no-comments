import { cookies } from 'next/headers'
import { getRequestMeta, withRequestMeta } from '../../../helpers'

export async function GET() {
  const c = await cookies()

  
  const meta = getRequestMeta(c)

  return new Response(null, {
    status: 200,
    headers: withRequestMeta(meta),
  })
}
