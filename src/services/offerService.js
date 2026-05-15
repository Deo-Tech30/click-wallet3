import {
  collection,
  addDoc,
} from "firebase/firestore";

import { db } from "../firebase/config";


const offersCollection =
  collection(
    db,
    "loanOffers"
  );


export const createOffer =
  async (offerData) => {

    try {

      const docRef =
        await addDoc(
          offersCollection,
          {
            ...offerData,
            status: "active",
            createdAt:
              new Date(),
          }
        );

      console.log(
        "Offer saved:",
        docRef.id
      );

      return docRef;

    } catch (error) {

      console.error(
        "Firestore save error:",
        error
      );
    }
  };