'use cache'


async function a() {
  
  this.foo()
  
  console.log(arguments)

  const b = async () => {
    'use server'
    
    this.foo()
    
    console.log(arguments)
  }
}

export const obj = {
  foo() {
    return 42
  },
  bar() {
    
    this.foo()
    
    console.log(arguments)
  },
}
