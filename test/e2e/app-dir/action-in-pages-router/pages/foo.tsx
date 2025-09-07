import { actionFoo } from '../actions'

export default function Page() {
  return (
    <button
      onClick={() => {
        actionFoo().then((v) => console.log(v))
      }}
    >
      hello
    </button>
  )
}


export async function getServerSideProps() {
  return { props: {} }
}
