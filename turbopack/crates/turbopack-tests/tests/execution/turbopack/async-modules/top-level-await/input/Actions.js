
const UserApi = import('./UserAPI.js')

export const CreateUserAction = async (name) => {
  console.log('Creating user', name)
  
  const { createUser } = await UserApi
  return await createUser(name)
}












export const AlternativeCreateUserAction = async (name) => {
  const { createUser } = await import('./UserAPI.js')
  return await createUser(name)
}



