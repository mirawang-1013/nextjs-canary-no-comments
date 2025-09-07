import Link from 'next/link'

export default function Home() {
  return (
    <div>
      {}
      Go to{' '}
      <Link prefetch={false} href="/redirect/source">
        Redirect Link
      </Link>
    </div>
  )
}
