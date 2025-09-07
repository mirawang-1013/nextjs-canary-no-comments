export const fetchCache = 'force-no-store'

export default async function Page() {
  
  
  await fetch('https://non-existent', {
    cache: 'no-store',
  })

  return (
    <>
      <p id="page">/force-no-store-bailout</p>
      <p id="now">{Date.now()}</p>
    </>
  )
}
