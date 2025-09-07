import React from 'react'
import { World } from '@c/world'


export function getServerSideProps() {
  return {
    props: {},
  }
}

export default function HelloPage() {
  return (
    <div>
      <World />
    </div>
  )
}
