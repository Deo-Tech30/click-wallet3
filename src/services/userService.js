import {
  collection,
  addDoc,
  getDocs,
  doc,
  getDoc,
  updateDoc,
} from "firebase/firestore";

import { db } from "../firebase/config";

const usersCollection = collection(db, "users");

export const createUser = async (userData) => {
  try {
    const docRef = await addDoc(usersCollection, {
      ...userData,
      createdAt: new Date(),
    });

    console.log("User created:", docRef.id);
    return docRef;
  } catch (error) {
    console.error("Create user error:", error);
  }
};

export const getUsers = async () => {
  try {
    const querySnapshot = await getDocs(usersCollection);

    const users = querySnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    console.log("Users fetched:", users);
    return users;
  } catch (error) {
    console.error("Fetch users error:", error);
  }
};

export const getUserById = async (userId) => {
  try {
    const userRef = doc(db, "users", userId);
    const userSnapshot = await getDoc(userRef);

    if (userSnapshot.exists()) {
      return {
        id: userSnapshot.id,
        ...userSnapshot.data(),
      };
    }

    console.log("User not found");
    return null;
  } catch (error) {
    console.error("Get user error:", error);
  }
};

export const updateUserProfile = async (userId, updatedData) => {
  try {
    const userRef = doc(db, "users", userId);

    await updateDoc(userRef, updatedData);

    console.log("User updated successfully");
  } catch (error) {
    console.error("Update user error:", error);
  }
};