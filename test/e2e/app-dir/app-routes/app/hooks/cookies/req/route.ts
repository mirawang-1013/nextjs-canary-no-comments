import { getRequestMeta, withRequestMeta } from '../../../../helpers'
import { NextRequest } from 'next/server'

export async function GET(req: NextRequest) {
  
  const meta = getRequestMeta(req.cookies)

  return new Response(null, {
    status: 200,
    headers: withRequestMeta(meta),
  })
}
