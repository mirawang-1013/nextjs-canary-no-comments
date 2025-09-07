import Link from 'next/link'

export default function Page() {
  return (
    <>
      <Link href="/" id="to-index">
        to /
      </Link>
      <br />
      {}
    </>
  )
}

export const metadata = {
  title: 'Inner Page',
}
