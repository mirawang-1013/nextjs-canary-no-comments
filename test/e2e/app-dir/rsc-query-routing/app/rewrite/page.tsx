import Link from 'next/link'

export default function Home() {
  return (
    <div>
      {}
      Go to{' '}
      <Link prefetch={false} href="/rewrite/source">
        Rewrite Link
      </Link>
    </div>
  )
}
