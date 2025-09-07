export function loadSub(v: string) {
  return require(`@/sub/${v}`)
}






export function loadSubFallback(v: string) {
  return require(`@sub/${v}`)
}
