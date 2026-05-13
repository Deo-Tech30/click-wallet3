import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
} from "firebase/auth";

import {
  doc,
  setDoc,
} from "firebase/firestore";

import {
  auth,
  db,
} from "../firebase/config";


// REGISTER USER
export const registerUser = async (
  email,
  password,
  role = "trader"
) => {

  try {

    // CREATE AUTH ACCOUNT
    const userCredential =
      await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );

    const user =
      userCredential.user;

    // CREATE FIRESTORE USER PROFILE
    await setDoc(
      doc(db, "users", user.uid),
      {
        email: user.email,
        role: role,
        createdAt: new Date(),
      }
    );

    console.log(
      "REGISTER SUCCESS:",
      user.uid
    );

    return user;

  } catch (error) {

    console.error(
      "REGISTER ERROR:",
      error.message
    );
  }
};


// LOGIN USER
export const loginUser = async (
  email,
  password
) => {

  try {

    const userCredential =
      await signInWithEmailAndPassword(
        auth,
        email,
        password
      );

    console.log(
      "LOGIN SUCCESS:",
      userCredential.user.uid
    );

    return userCredential.user;

  } catch (error) {

    console.error(
      "LOGIN ERROR:",
      error.message
    );
  }
};


// LOGOUT USER
export const logoutUser =
  async () => {

  try {

    await signOut(auth);

    console.log(
      "LOGOUT SUCCESS"
    );

  } catch (error) {

    console.error(
      "LOGOUT ERROR:",
      error.message
    );
  }
};


// AUTH LISTENER
export const listenToAuthChanges =
  (callback) => {

  return onAuthStateChanged(
    auth,
    callback
  );
};