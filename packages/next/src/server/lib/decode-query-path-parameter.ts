
export function decodeQueryPathParameter(value: string) {
  
  
  try {
    return decodeURIComponent(value)
  } catch {
    return value
  }
}
