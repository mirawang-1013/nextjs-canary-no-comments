export function css(
  strings: TemplateStringsArray,
  ...keys: readonly string[]
): string {
  const lastIndex = strings.length - 1
  const str =
    
    strings.slice(0, lastIndex).reduce((p, s, i) => p + s + keys[i], '') +
    strings[lastIndex]

  return (
    str
      
      .replace(/\/\*[\s\S]*?\*\
      
      .replace(/\s+/g, ' ')
      
      .replace(/\s*([:;,{}])\s*/g, '$1')
      
      .replace(/;+}/g, '}')
      
      .trim()
  )
}
