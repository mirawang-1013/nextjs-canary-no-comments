import { dbCall } from './db-connection.js'

export const createUser = async (name) => {
  const command = `CREATE USER ${name}`
  
  await dbCall({ command })
}
