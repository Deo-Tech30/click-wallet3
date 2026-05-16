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
      collection(db, "loanApplications")
    );

  const applications =
    snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
    }));


  const totalApplications =
    applications.length;

  const approvedLoans =
    applications.filter(a =>
      a.status === "approved"
    ).length;

  const activeLoans =
    applications.filter(a =>
      a.status === "active"
    ).length;

  const completedLoans =
    applications.filter(a =>
      a.status === "completed"
    ).length;


  const overdueLoans =
    applications.filter(a =>
      a.dueDate &&
      a.status !== "completed" &&
      new Date(a.dueDate) < new Date()
    ).length;


  // 💡 NEW: RISK SCORE ENGINE
  const riskScores =
    applications.map(app => {

      let score = 0;

      if (app.status === "rejected") score += 30;
      if (app.status === "approved") score += 10;
      if (app.status === "active") score += 20;

      if (app.totalPaid > 0) score -= 10;

      if (
        app.dueDate &&
        new Date(app.dueDate) < new Date() &&
        app.status !== "completed"
      ) {
        score += 40;
      }

      if (score < 20) return "LOW";
      if (score < 50) return "MEDIUM";
      return "HIGH";
    });


  const lowRisk =
    riskScores.filter(r => r === "LOW").length;

  const mediumRisk =
    riskScores.filter(r => r === "MEDIUM").length;

  const highRisk =
    riskScores.filter(r => r === "HIGH").length;


  return {
    totalApplications,
    approvedLoans,
    activeLoans,
    completedLoans,
    overdueLoans,

    lowRisk,
    mediumRisk,
    highRisk,
  };
}