


export function getServerSideProps() {
  return {
    notFound: true,
  }
}

export default function Page() {
  return <p>nested catch-all</p>
}
