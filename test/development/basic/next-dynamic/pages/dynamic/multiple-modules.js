
import dynamic from 'next/dynamic'

const Hello = dynamic(
  import( '../../components/hello3')
)
const Hello2 = dynamic(
  import( '../../components/hello4')
)

export default () => {
  return (
    <div>
      <Hello />
      <Hello />
      <Hello />
      <Hello />
      <Hello />
      <Hello />
      <Hello />
    </div>
  )
}
