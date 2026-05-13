import {
  collection,
  addDoc,
 getDocs,
} from "firebase/firestore";

import { db } from "../firebase/config";

const repaymentsCollection = collection(
  db,
  "repayments"
);


// CREATE REPAYMENT
export const createRepayment = async (
  repaymentData
) => {
  try {
    const docRef = await addDoc(
      repaymentsCollection,
      {
        ...repaymentData,
        paidAt: new Date(),
      }
    );

    console.log(
      "Repayment recorded:",
      docRef.id
    );

    return docRef;
  } catch (error) {
    console.error(
      "Create repayment error:",
      error
    );
  }
};


// GET REPAYMENTS
export const getRepayments = async () => {
  try {
    const querySnapshot = await getDocs(
      repaymentsCollection
    );

    const repayments = querySnapshot.docs.map(
      (doc) => ({
        id: doc.id,
        ...doc.data(),
      })
    );

    console.log(
      "Repayments fetched:",
      repayments
    );

    return repayments;
  } catch (error) {
    console.error(
      "Fetch repayments error:",
      error
    );
  }
};