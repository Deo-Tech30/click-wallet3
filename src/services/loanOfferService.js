import {
  collection,
  addDoc,
  getDocs,
} from "firebase/firestore";

import { db } from "../firebase/config";

const loanOffersCollection = collection(db, "loanOffers");


// CREATE LOAN OFFER
export const createLoanOffer = async (loanData) => {
  try {
    const docRef = await addDoc(loanOffersCollection, {
      ...loanData,
      createdAt: new Date(),
    });

    console.log("Loan offer created:", docRef.id);

    return docRef;
  } catch (error) {
    console.error("Create loan offer error:", error);
  }
};


// GET LOAN OFFERS
export const getLoanOffers = async () => {
  try {
    const querySnapshot = await getDocs(loanOffersCollection);

    const loanOffers = querySnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    console.log("Loan offers fetched:", loanOffers);

    return loanOffers;
  } catch (error) {
    console.error("Fetch loan offers error:", error);
  }
};