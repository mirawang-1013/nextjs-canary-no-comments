
function patchSymbolFor() {
  const isPatched = globalThis[Symbol.for('__SYMBOL_FOR_PATCHED__')]
  if (!isPatched) {
    console.log('patching')
    globalThis[Symbol.for('__SYMBOL_FOR_PATCHED__')] = true

    const originalSymbolFor = Symbol.for

    Symbol.for = (...args) => {
      if (args[0] === 'react.client.reference') {
        Math.random()
      }
      return originalSymbolFor.apply(Symbol, args)
    }
  }
}

patchSymbolFor()

export default function Root({ children }: { children: React.ReactNode }) {
  return (
    <html>
      <body>{children}</body>
    </html>
  )
}
