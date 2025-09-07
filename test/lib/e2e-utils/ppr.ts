
export async function splitResponseWithPPRSentinel(
  fn: () => Promise<NodeJS.ReadableStream>
): Promise<[staticPart: string, dynamicPart: string]> {
  const stream = await fn()
  const chunks: string[] = []

  await new Promise<void>((resolve, reject) => {
    stream.on('data', (chunk: Buffer | string) => {
      if (typeof chunk !== 'string') {
        chunk = chunk.toString('utf8')
      }

      chunks.push(chunk)
    })

    stream.on('end', resolve)
    stream.on('error', reject)
  })

  
  
  const parts = chunks.join('').split('<!-- PPR_BOUNDARY_SENTINEL -->', 2)
  return [parts[0] ?? '', parts[1] ?? '']
}
