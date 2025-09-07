import { Hello } from '@mycomponent'


export function getServerSideProps() {
  return {
    props: {},
  }
}

export default function SingleAlias() {
  return (
    <div>
      <Hello />
    </div>
  )
}
