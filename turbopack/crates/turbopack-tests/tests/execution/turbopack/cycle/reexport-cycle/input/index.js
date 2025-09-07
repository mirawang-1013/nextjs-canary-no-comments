

it('should error on reexport cycles', async () => {
  await import('./a')
  
  
})

it('should error on self reexport cycle', async () => {
  await import('./self')
  
  
})
