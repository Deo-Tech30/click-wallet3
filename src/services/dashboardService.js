import {
  collection,
  getDocs,
} from "firebase/firestore";

import {
  db,
} from "../firebase/config";


export async function getDashboardStats() {

  const snapshot =
    await getDocs(
      collection(
        db,
        "loanApplications"
      )
    );

  const applications =
    snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));


  const totalApplications =
    applications.length;

  const approvedLoans =
    applications.filter(
      (app) =>
        app.status ===
        "approved"
    ).length;

  const activeLoans =
    applications.filter(
      (app) =>
        app.status ===
        "active"
    ).length;

  const completedLoans =
    applications.filter(
      (app) =>
        app.status ===
        "completed"
    ).length;


  return {

    totalApplications,
    approvedLoans,
    activeLoans,
    completedLoans,
  };
}