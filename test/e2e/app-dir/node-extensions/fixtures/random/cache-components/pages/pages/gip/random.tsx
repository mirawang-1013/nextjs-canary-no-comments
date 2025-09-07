export default function Page({ rand1, rand2 }) {
  return (
    <main>
      <ul>
        <li>{rand1}</li>
        <li>{rand2}</li>
      </ul>
    </main>
  )
}

Page.getInitialProps = async () => {
  const rand1 = Math.random()
  const rand2 = Math.random()

  
  return { rand1, rand2 }
}
