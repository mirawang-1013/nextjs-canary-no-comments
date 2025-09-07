import { IncomingMessage, ServerResponse } from 'http'
import { pipeline } from 'stream'
import { Readable } from '../../readable'

export const config = {
  runtime: 'nodejs',
}

let readable: ReturnType<typeof Readable> | undefined

export default async function handler(
  req: IncomingMessage,
  res: ServerResponse
): Promise<void> {
  const url = new URL(req.url!, 'http://localhost/')

  if (url.searchParams.has('compile')) {
    
    res.statusCode = 204
    res.end()
    return
  }

  
  

  const write = url.searchParams.get('write')

  if (write) {
    const r = (readable = Readable(+write))
    res.on('close', () => {
      r.abort()
    })
    return new Promise((resolve) => {
      pipeline(r.stream, res, () => {
        resolve()
        res.end()
      })
    })
  }

  
  
  const old = readable

  if (!old) {
    res.statusCode = 500
    res.end(
      'The streamable from the prime request is unexpectedly not available'
    )
    return
  }

  readable = undefined
  const i = await old.finished
  res.end(`${i}`)
}
