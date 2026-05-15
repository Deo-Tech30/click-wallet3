import {
  collection,
  addDoc,
  getDocs,
  query,
  where,
} from "firebase/firestore";

import { db } from "../firebase/config";

export const createApplication = async (data) => {
  return await addDoc(collection(db, "loanApplications"), {
    ...data,
    status: "pending",
    createdAt: new Date(),
  });
};

export const getAgentApplications = async (agentId) => {
  const q = query(
    collection(db, "loanApplications"),
    where("agentId", "==", agentId)
  );

  const snap = await getDocs(q);

  return snap.docs.map(doc => ({
    id: doc.id,
    ...doc.data()
  }));
};