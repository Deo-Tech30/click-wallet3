import {
  collection,
  addDoc,
  getDocs,
  query,
  where,
} from "firebase/firestore";

import { db } from "../firebase/config";


export const createApplication =
  async (applicationData) => {

    await addDoc(
      collection(
        db,
        "loanApplications"
      ),
      {
        ...applicationData,

        createdAt:
          new Date(),
      }
    );
  };


export const getAgentApplications =
  async (agentId) => {

    const q = query(
      collection(
        db,
        "loanApplications"
      ),
      where(
        "agentId",
        "==",
        agentId
      )
    );

    const querySnapshot =
      await getDocs(q);

    return querySnapshot.docs.map(
      (doc) => ({
        id: doc.id,
        ...doc.data(),
      })
    );
  };

  import {
  updateDoc,
  doc,
} from "firebase/firestore";

export const getAllApplications =
  async () => {

    const querySnapshot =
      await getDocs(
        collection(
          db,
          "loanApplications"
        )
      );

    return querySnapshot.docs.map(
      (doc) => ({
        id: doc.id,
        ...doc.data(),
      })
    );
  };

export const updateApplicationStatus =
  async (
    applicationId,
    status,
    extraData = {}
  ) => {


    await updateDoc(
      doc(
        db,
        "loanApplications",
        applicationId
      ),
      
      {
  status,
  ...extraData,
}

    );
  };

  export const recordRepayment = async (
  applicationId,
  applicationData,
  paymentAmount
) => {
  try {

    const newTotalPaid =
      Number(applicationData.totalPaid || 0)
      + Number(paymentAmount);

    const newRemainingBalance =
      Number(applicationData.amount || 0)
      - newTotalPaid;

    let newStatus =
      applicationData.status;

    if (newRemainingBalance <= 0) {
      newStatus = "completed";
    }

    const applicationRef = doc(
      db,
      "applications",
      applicationId
    );

    await updateDoc(applicationRef, {
      totalPaid: newTotalPaid,

      remainingBalance:
        newRemainingBalance <= 0
          ? 0
          : newRemainingBalance,

      status: newStatus,
    });

  } catch (error) {
    console.error(error);
    throw error;
  }
};