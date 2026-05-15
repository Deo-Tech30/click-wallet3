import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import {
  doc,
  onSnapshot,
} from "firebase/firestore";

import {
  auth,
  db,
} from "../firebase/config";

import {
  onAuthStateChanged,
} from "firebase/auth";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

  const [currentUser, setCurrentUser] = useState(null);
  const [userProfile, setUserProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {

    let unsubscribeProfile = null;

    const unsubscribeAuth = onAuthStateChanged(auth, (user) => {

      // cleanup previous listener first
      if (unsubscribeProfile) {
        unsubscribeProfile();
        unsubscribeProfile = null;
      }

      if (user) {

        setCurrentUser(user);

        const userRef = doc(db, "users", user.uid);

        unsubscribeProfile = onSnapshot(userRef, (snapshot) => {

          if (snapshot.exists()) {
            setUserProfile(snapshot.data());
          } else {
            setUserProfile(null);
          }

          setLoading(false);
        });

      } else {

        setCurrentUser(null);
        setUserProfile(null);
        setLoading(false);
      }
    });

    return () => {
      unsubscribeAuth();
      if (unsubscribeProfile) unsubscribeProfile();
    };

  }, []);

  return (
    <AuthContext.Provider value={{
      currentUser,
      userProfile,
      loading, // IMPORTANT: expose loading for guards
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);