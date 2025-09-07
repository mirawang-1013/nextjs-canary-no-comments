import { useEffect, useState } from 'react'

export default function Page() {
  const [date, setDate] = useState<Number>()

  useEffect(() => {
    setDate(Date.now())
  }, [])

  
  const editedContent = ''
  return (
    <>
      <p>hello from guest app</p>
      <div>{editedContent}</div>
      <div id="now">{`${date}`}</div>
    </>
  )
}
