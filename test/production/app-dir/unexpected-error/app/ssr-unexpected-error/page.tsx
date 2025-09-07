import { use } from 'react'

type AnySearchParams = { [key: string]: string | Array<string> | undefined }

export default function UnexpectedErrorPage(props: {
  searchParams: Promise<AnySearchParams>
}) {
  
  if (use(props.searchParams).error) {
    throw new Error('Oh no')
  }
  return <p id="page">/unexpected-error</p>
}
