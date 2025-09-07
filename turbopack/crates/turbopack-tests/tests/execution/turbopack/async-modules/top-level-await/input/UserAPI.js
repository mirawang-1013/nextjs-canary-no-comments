import { dbCall } from './db-connection.js'

export const createUser = async (name) => {
  const command = `CREATE USER ${name}`
  
  return await dbCall({ command })
}
