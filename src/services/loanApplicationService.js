import {
  collection,
  addDoc,
  getDocs,
} from "firebase/firestore";

import { db } from "../firebase/config";

const loanApplicationsCollection = collection(
  db,
  "loanApplications"
);


// CREATE LOAN APPLICATION
export const createLoanApplication = async (
  applicationData
) => {
  try {
    const docRef = await addDoc(
      loanApplicationsCollection,
      {
        ...applicationData,
        appliedAt: new Date(),
      }
    );

    console.log(
      "Loan application created:",
      docRef.id
    );

    return docRef;
  } catch (error) {
    console.error(
      "Create loan application error:",
      error
    );
  }
};


// GET LOAN APPLICATIONS
export const getLoanApplications = async () => {
  try {
    const querySnapshot = await getDocs(
      loanApplicationsCollection
    );

    const applications = querySnapshot.docs.map(
      (doc) => ({
        id: doc.id,
        ...doc.data(),
      })
    );

    console.log(
      "Loan applications fetched:",
      applications
    );

    return applications;
  } catch (error) {
    console.error(
      "Fetch loan applications error:",
      error
    );
  }
};