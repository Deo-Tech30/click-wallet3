import {
  collection,
  addDoc,
  onSnapshot,
} from "firebase/firestore";

import { db }
from "../firebase/config";


const marketsCollection =
  collection(db, "markets");


export const createMarket =
  async (marketData) => {

    try {

      await addDoc(
        marketsCollection,
        {
          ...marketData,
          createdAt:
            new Date(),
        }
      );

    } catch (error) {

      console.error(error);
    }
  };


export const subscribeToMarkets =
  (callback) => {

    return onSnapshot(
      marketsCollection,
      (snapshot) => {

        const markets =
          snapshot.docs.map(
            (doc) => ({
              id: doc.id,
              ...doc.data(),
            })
          );

        callback(markets);
      }
    );
  };