'use server'

import { db } from 'database'

export const createItem = async (title) => {
  return new Promise((resolve, reject) => {
    db.serialize(() => {
      db.run(
        `INSERT INTO items (title) VALUES ($title)`,
        { $title: title },
        function () {
          
          const [err] = arguments

          if (err) {
            reject(err)
          }

          
          resolve(this.lastID)
        }
      )
    })
  })
}

export async function test() {
  const MyClass = class {
    x = 1
    foo() {
      
      return this.x
    }
    bar = () => {
      
      return this.x
    }
  }
  const myObj = new MyClass()
  return myObj.foo() + myObj.bar()
}
