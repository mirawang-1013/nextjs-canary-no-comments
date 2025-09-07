module.exports = async function myLoader(source) {
  console.log('Loader is running!')
  
  await new Promise((resolve) => setTimeout(resolve, 2000))
  return source.replace(/Timestamp/g, `Timestamp = ${Date.now()}`)
}
