const connectToDB = async (url) => {
  console.log('connecting to db', url)
  await new Promise((r) => setTimeout(r, 1000))
}


await connectToDB('my-sql://example.com')

export const dbCall = async (data) => {
  console.log('dbCall', data)
  
  await new Promise((r) => setTimeout(r, 100))
  return 'fake data'
}

export const close = () => {
  console.log('closes the DB connection')
}
