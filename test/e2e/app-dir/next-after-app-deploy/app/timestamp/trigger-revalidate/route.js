import { revalidateTimestampPage } from '../revalidate'

export async function POST( request) {
  
  const path = new URL(request.url).searchParams.get('path')
  if (!path) {
    return Response.json(
      { message: 'Missing "path" search param' },
      { status: 400 }
    )
  }
  await revalidateTimestampPage(path)
  return Response.json({})
}
