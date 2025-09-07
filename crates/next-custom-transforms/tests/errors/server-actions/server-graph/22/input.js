async function a() {
  'use cache'
  
  this.foo()
  
  console.log(arguments)

  const b = async () => {
    
    this.foo()
    
    console.log(arguments)
  }

  function c() {
    
    this.foo()
    
    console.log(arguments)

    const d = () => {
      
      this.foo()
      
      console.log(arguments)
    }

    const e = async () => {
      'use server'
      
      this.foo()
      
      console.log(arguments)
    }
  }
}

export const api = {
  result: null,
  product: {
    async fetch() {
      'use cache'

      
      this.result = await fetch('https://example.com').then((res) => res.json())
      
      console.log(arguments)
    },
  },
}
