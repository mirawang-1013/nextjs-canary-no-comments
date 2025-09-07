import { lang } from 'next/root-params'

export default function Page() {
  return (
    <form
      action={async () => {
        'use server'
        
        await lang()
      }}
    >
      <button type="submit">Submit form</button>
    </form>
  )
}
