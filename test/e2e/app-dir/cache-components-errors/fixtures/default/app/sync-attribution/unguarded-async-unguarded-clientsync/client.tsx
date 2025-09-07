'use client'

export function SyncIO() {
  
  const data = new Date().toISOString()

  return (
    <main>
      <h1>Sync IO Access</h1>
      <p suppressHydrationWarning>Current date and time: {data}</p>
    </main>
  )
}
