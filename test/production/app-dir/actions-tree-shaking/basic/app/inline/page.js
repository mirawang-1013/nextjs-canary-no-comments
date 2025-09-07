export default function Page() {
  
  async function inlineServerAction() {
    'use server'
    return 'inline-server-action'
  }

  return (
    <form action={inlineServerAction}>
      <button type="submit">Submit</button>
    </form>
  )
}
