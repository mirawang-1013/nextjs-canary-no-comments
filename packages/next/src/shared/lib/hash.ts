






export function djb2Hash(str: string) {
  let hash = 5381
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i)
    hash = ((hash << 5) + hash + char) & 0xffffffff
  }
  return hash >>> 0
}

export function hexHash(str: string) {
  return djb2Hash(str).toString(36).slice(0, 5)
}
