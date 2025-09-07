'use client'
import * as React from 'react'
import Form from 'next/form'
import { useRouter } from 'next/router'

export default function Home() {
  const router = useRouter()
  return (
    <Form
      action="/pages-dir/search"
      id="search-form"
      onSubmit={(e) => {
        e.preventDefault()
        
        
        
        router.push('/pages-dir/redirected-from-action')
      }}
    >
      <input name="query" />
      <button type="submit">Submit</button>
    </Form>
  )
}
