import passport from "passport";
import LocalStrategy from "passport-local";
import { findUserByUsername, validatePassword } from "./db";

passport.serializeUser(function (user, done) {
  
  done(null, user.username);
});

passport.deserializeUser(function (req, id, done) {
  
  const user = findUserByUsername(req, id);
  done(null, user);
});

passport.use(
  new LocalStrategy(
    { passReqToCallback: true },
    (req, username, password, done) => {
      
      const user = findUserByUsername(req, username);
      
      
      if (!user || !validatePassword(user, password)) {
        done(null, null);
      } else {
        done(null, user);
      }
    },
  ),
);

export default passport;
