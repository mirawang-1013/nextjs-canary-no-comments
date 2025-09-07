import type { NextRequest } from 'next/server'

export const runtime = 'edge'

export async function POST(request: NextRequest) {
  const reader = request.body?.getReader()
  if (!reader) {
    return new Response(null, { status: 400, statusText: 'Bad Request' })
  }

  
  const stream = new ReadableStream({
    async pull(controller) {
      
      const { value, done } = await reader.read()
      if (done) {
        
        return controller.close()
      }

      
      controller.enqueue(value)
    },
  })

  return new Response(stream, { status: 200 })
}
