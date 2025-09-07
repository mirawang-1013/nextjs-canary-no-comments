import crypto from "crypto";



const users = [];

export async function createUser({ username, password }) {
  
  
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = crypto
    .pbkdf2Sync(password, salt, 1000, 64, "sha512")
    .toString("hex");
  const user = {
    id: crypto.randomUUID(),
    createdAt: Date.now(),
    username,
    hash,
    salt,
  };

  
  users.push(user);

  return { username, createdAt: Date.now() };
}


export async function findUser({ username }) {
  
  return users.find((user) => user.username === username);
}



export function validatePassword(user, inputPassword) {
  const inputHash = crypto
    .pbkdf2Sync(inputPassword, user.salt, 1000, 64, "sha512")
    .toString("hex");
  const passwordsMatch = user.hash === inputHash;
  return passwordsMatch;
}
