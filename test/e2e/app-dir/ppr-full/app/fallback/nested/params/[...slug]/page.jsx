

export default async function Page(props) {
  const params = await props.params
  

  return <div data-slug={params.slug.join('/')}>{params.slug.join('/')}</div>
}
