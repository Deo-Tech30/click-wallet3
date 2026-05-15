import {
  collection,
  addDoc,
  onSnapshot,
  doc,
  updateDoc,
} from "firebase/firestore";

import { db }
from "../firebase/config";


const agentsCollection =
  collection(db, "agents");


export const createAgent =
  async (agentData) => {

    try {

      await addDoc(
        agentsCollection,
        {
          ...agentData,
          status: "active",
          createdAt:
            new Date(),
        }
      );

    } catch (error) {

      console.error(
        "Create agent error:",
        error
      );
    }
  };


export const subscribeToAgents =
  (callback) => {

    return onSnapshot(
      agentsCollection,
      (snapshot) => {

        const agents =
          snapshot.docs.map(
            (doc) => ({
              id: doc.id,
              ...doc.data(),
            })
          );

        callback(agents);
      }
    );
  };

  export const updateAgentStatus =
  async (
    agentId,
    status
  ) => {

    try {

      const agentRef =
        doc(
          db,
          "agents",
          agentId
        );

      await updateDoc(
        agentRef,
        {
          status,
        }
      );

    } catch (error) {

      console.error(
        "Update status error:",
        error
      );
    }
  };