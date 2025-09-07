import Link from 'next/link'



import next from 'next'


export function getServerSideProps() {
  return {
    props: {},
  }
}

export default function Page() {
  return (
    <div>
      <Link href="/about">About Page</Link>
      <p className="index-page">Hello World</p>
    </div>
  )
}
