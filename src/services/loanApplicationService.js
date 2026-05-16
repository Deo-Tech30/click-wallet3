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