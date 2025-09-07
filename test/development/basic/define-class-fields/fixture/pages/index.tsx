
import { makeObservable, observable } from 'mobx'

import { observer } from 'mobx-react'
import React from 'react'

class Person {
  

  
  name: string

  constructor() {
    
    makeObservable(this, {
      name: observable,
    })
  }
}

const person = new Person()

const PersonView = observer(() => {
  const changeName = () => {
    person.name = 'next'
  }
  return (
    <>
      <div id="name">this is my name: {person.name}</div>
      <button id="action" onClick={changeName}>
        Change Name
      </button>
    </>
  )
})

export default function Home() {
  return <PersonView />
}
