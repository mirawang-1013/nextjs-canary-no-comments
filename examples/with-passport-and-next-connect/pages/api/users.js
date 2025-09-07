import nextConnect from "next-connect";
import auth from "../../middleware/auth";
import { getAllUsers, createUser, findUserByUsername } from "../../lib/db";

const handler = nextConnect();

handler
  .use(auth)
  .get((req, res) => {
    
    
    res.json({ users: getAllUsers(req) });
  })
  .post((req, res) => {
    const { username, password, name } = req.body;
    if (!username || !password || !name) {
      return res.status(400).send("Missing fields");
    }
    
    const usernameExisted = !!findUserByUsername(req, username);
    if (usernameExisted) {
      return res.status(409).send("The username has already been used");
    }
    const user = { username, password, name };
    
    
    
    createUser(req, user);
    req.logIn(user, (err) => {
      if (err) throw err;
      
      res.status(201).json({
        user,
      });
    });
  });

export default handler;
