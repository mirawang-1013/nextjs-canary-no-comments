import { useState, useEffect, createContext, useContext } from "react";
import { createFirebaseApp } from "../firebase/clientApp";
import { getAuth, onAuthStateChanged } from "firebase/auth";

export const UserContext = createContext();

export default function UserContextComp({ children }) {
  const [user, setUser] = useState(null);
  const [loadingUser, setLoadingUser] = useState(true); 

  useEffect(() => {
    
    const app = createFirebaseApp();
    const auth = getAuth(app);
    const unsubscriber = onAuthStateChanged(auth, async (user) => {
      try {
        if (user) {
          
          const { uid, displayName, email, photoURL } = user;
          
          
          setUser({ uid, displayName, email, photoURL });
        } else setUser(null);
      } catch (error) {
        
      } finally {
        setLoadingUser(false);
      }
    });

    
    return () => unsubscriber();
  }, []);

  return (
    <UserContext.Provider value={{ user, setUser, loadingUser }}>
      {children}
    </UserContext.Provider>
  );
}


export const useUser = () => useContext(UserContext);
