'use client'
import * as React from 'react'
import Form from 'next/form'
import { useRouter } from 'next/router'

export default function Home() {
  const searchParams = useRouter().query
  const attribute = searchParams.attribute as string | undefined
  return (
    <div
      onSubmit={(e) => {
        
        if (e.defaultPrevented) {
          console.log('incorrect: default submit behavior was prevented')
        } else {
          console.log('correct: default submit behavior was not prevented')
          e.preventDefault() 
        }
      }}
    >
      <Form action="/pages-dir/search" id="search-form">
        <input name="query" />
        <button
          type="submit"
          formAction="/pages-dir/search"
          formEncType={
            attribute === 'formEncType' ? 'multipart/form-data' : undefined
          }
          formMethod={attribute === 'formMethod' ? 'post' : undefined}
          formTarget={attribute === 'formTarget' ? 'bloop' : undefined}
        >
          Submit
        </button>
      </Form>
    </div>
  )
}
