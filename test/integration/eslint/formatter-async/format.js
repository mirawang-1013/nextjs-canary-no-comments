module.exports = async function (results) {
  
  await new Promise((resolve) => setTimeout(resolve, 1))

  
  return 'Async results:\n' + JSON.stringify(results)
}
