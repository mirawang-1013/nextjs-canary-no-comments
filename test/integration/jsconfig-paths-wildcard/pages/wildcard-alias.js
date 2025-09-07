import myfile from 'mypackage/myfile'


export function getServerSideProps() {
  return {
    props: {},
  }
}

export default function WildcardAlias() {
  return <div>{myfile.hello}</div>
}
