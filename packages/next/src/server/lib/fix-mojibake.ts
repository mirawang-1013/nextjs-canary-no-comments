


export function fixMojibake(input: string): string {
  
  const bytes = new Uint8Array(input.length)
  for (let i = 0; i < input.length; i++) {
    bytes[i] = input.charCodeAt(i)
  }

  
  const decoder = new TextDecoder('utf-8')
  return decoder.decode(bytes)
}
