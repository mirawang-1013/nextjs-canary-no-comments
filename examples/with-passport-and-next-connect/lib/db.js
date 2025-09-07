import crypto from "crypto";

export function getAllUsers(req) {
  
  return req.session.users;
}

export function createUser(req, { username, password, name }) {
  
  
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = crypto
    .pbkdf2Sync(password, salt, 1000, 64, "sha512")
    .toString("hex");
  const user = {
    id: crypto.randomUUID(),
    createdAt: Date.now(),
    username,
    name,
    hash,
    salt,
  };

  
  
  req.session.users.push(user);
}

export function findUserByUsername(req, username) {
  
  
  return req.session.users.find((user) => user.username === username);
}

export function updateUserByUsername(req, username, update) {
  
  
  const user = req.session.users.find((u) => u.username === username);
  Object.assign(user, update);
  return user;
}

export function deleteUser(req, username) {
  
  
  req.session.users = req.session.users.filter(
    (user) => user.username !== req.user.username,
  );
}



export function validatePassword(user, inputPassword) {
  const inputHash = crypto
    .pbkdf2Sync(inputPassword, user.salt, 1000, 64, "sha512")
    .toString("hex");
  const passwordsMatch = user.hash === inputHash;
  return passwordsMatch;
}
