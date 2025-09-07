export async function getServerSideProps() {
  
  
  await new Promise((resolve) => setTimeout(resolve, 5000))
  return { props: {} }
}

export default function Page() {
  return null
}
