'use server'

export async function action(instance) {
  
  console.log(instance.value)
  return 'action result'
}
