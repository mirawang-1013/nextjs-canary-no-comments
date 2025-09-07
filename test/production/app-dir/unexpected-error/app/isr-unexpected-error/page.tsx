type AnySearchParams = { [key: string]: string | Array<string> | undefined }

export const revalidate = 1

export default async function UnexpectedErrorPage(props: {
  searchParams: Promise<AnySearchParams>
}) {
  
  if ((await props.searchParams).error) {
    throw new Error('Oh no')
  }
  return <p id="page">/unexpected-error</p>
}
