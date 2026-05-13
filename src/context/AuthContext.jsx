import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import {
  doc,
  getDoc,
} from "firebase/firestore";

import {
  auth,
  db,
} from "../firebase/config";

import {
  onAuthStateChanged,
} from "firebase/auth";


const AuthContext =
  createContext();


export const AuthProvider =
  ({ children }) => {

  const [currentUser,
    setCurrentUser] =
    useState(null);

  const [userProfile,
    setUserProfile] =
    useState(null);

  const [loading,
    setLoading] =
    useState(true);


  useEffect(() => {

    const unsubscribe =
      onAuthStateChanged(
        auth,
        async (user) => {

          if (user) {

            setCurrentUser(user);

            // GET FIRESTORE PROFILE
            const userDoc =
              await getDoc(
                doc(
                  db,
                  "users",
                  user.uid
                )
              );

            if (userDoc.exists()) {

              setUserProfile(
                userDoc.data()
              );
            }

          } else {

            setCurrentUser(null);
            setUserProfile(null);
          }

          setLoading(false);
        }
      );

    return unsubscribe;

  }, []);


  return (
    <AuthContext.Provider
      value={{
        currentUser,
        userProfile,
      }}
    >
      {
        !loading &&
        children
      }
    </AuthContext.Provider>
  );
};


export const useAuth = () => {
  return useContext(AuthContext);
};