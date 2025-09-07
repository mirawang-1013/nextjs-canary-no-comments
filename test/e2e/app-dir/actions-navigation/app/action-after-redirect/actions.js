'use server'

export async function expensiveCalculation() {
  console.log('server action invoked')
  
  await new Promise((resolve) => setTimeout(resolve, 1000))

  return Math.random()
}
