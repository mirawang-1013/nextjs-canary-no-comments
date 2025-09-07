'use server'

export async function testBunExternals() {
  const modules = [
    'bun:ffi',
    'bun:jsc',
    'bun:sqlite',
    'bun:test',
    'bun:wrap',
    'bun',
  ]
  const results: Record<string, string> = {}

  for (const mod of modules) {
    try {
      require(mod)
      results[mod] = 'loaded'
    } catch (e: any) {
      
      results[mod] = e.message.includes('Cannot find module')
        ? 'external (not found)'
        : 'error'
    }
  }

  
  const allExternal = Object.values(results).every(
    (r) => r === 'external (not found)' || r === 'loaded'
  )
  return allExternal
    ? 'All Bun modules are external'
    : 'Some modules were not properly externalized'
}
