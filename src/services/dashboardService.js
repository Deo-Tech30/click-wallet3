import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase/config";

/* =========================
   DASHBOARD ANALYTICS ENGINE (RESTORED + EXTENDED)
========================= */
export const getDashboardStats = async () => {
  try {
    const snapshot = await getDocs(
      collection(db, "applications")
    );

    const applications = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    /* =========================
       CORE COUNTS
    ========================= */
    const totalApplications = applications.length;

    const approvedLoans = applications.filter(
      (app) => app.status === "approved"
    ).length;

    const activeLoans = applications.filter(
      (app) => app.status === "active"
    ).length;

    const completedLoans = applications.filter(
      (app) => app.status === "completed"
    ).length;

    const overdueLoans = applications.filter((app) => {
      if (!app.dueDate) return false;
      return (
        app.status !== "completed" &&
        new Date(app.dueDate) < new Date()
      );
    }).length;

    /* =========================
       MONEY TRACKING
    ========================= */
    const totalDisbursed = applications.reduce(
      (sum, app) => sum + Number(app.amount || 0),
      0
    );

    const totalCollected = applications.reduce(
      (sum, app) => sum + Number(app.totalPaid || 0),
      0
    );

    const outstandingBalance =
      totalDisbursed - totalCollected;

    /* =========================
       RISK ENGINE (STABLE)
    ========================= */
    let lowRisk = 0;
    let mediumRisk = 0;
    let highRisk = 0;

    applications.forEach((app) => {
      const amount = Number(app.amount || 0);

      if (amount <= 500000) {
        lowRisk++;
      } else if (amount <= 2000000) {
        mediumRisk++;
      } else {
        highRisk++;
      }
    });

    /* =========================
       AGENT PERFORMANCE ENGINE
    ========================= */
    const agentMap = {};

    applications.forEach((app) => {
      const agentId = app.agentId || "Unknown Agent";

      if (!agentMap[agentId]) {
        agentMap[agentId] = {
          agentId,
          total: 0,
          approved: 0,
          active: 0,
          completed: 0,
        };
      }

      agentMap[agentId].total++;

      if (app.status === "approved") agentMap[agentId].approved++;
      if (app.status === "active") agentMap[agentId].active++;
      if (app.status === "completed") agentMap[agentId].completed++;
    });

    const agentStats = Object.values(agentMap);

    /* =========================
       FINANCIAL PERFORMANCE LAYER (NEW)
    ========================= */

    const repaymentRate =
      totalDisbursed > 0
        ? (totalCollected / totalDisbursed) * 100
        : 0;

    const estimatedProfit = totalCollected * 0.08;

    let portfolioHealth = 100;

    portfolioHealth -= overdueLoans * 2;
    portfolioHealth -= highRisk * 3;

    if (portfolioHealth < 0) portfolioHealth = 0;

    let defaultRiskLevel = "LOW";

    if (repaymentRate < 40) defaultRiskLevel = "HIGH";
    else if (repaymentRate < 70) defaultRiskLevel = "MEDIUM";

    /* =========================
       FINAL RETURN OBJECT
    ========================= */
    return {
      totalApplications,
      approvedLoans,
      activeLoans,
      completedLoans,
      overdueLoans,

      totalDisbursed,
      totalCollected,
      outstandingBalance,

      lowRisk,
      mediumRisk,
      highRisk,

      agentStats,

      /* NEW FINTECH METRICS */
      repaymentRate,
      estimatedProfit,
      portfolioHealth,
      defaultRiskLevel,
    };
  } catch (error) {
    console.error("Dashboard Error:", error);

    return {
      totalApplications: 0,
      approvedLoans: 0,
      activeLoans: 0,
      completedLoans: 0,
      overdueLoans: 0,

      totalDisbursed: 0,
      totalCollected: 0,
      outstandingBalance: 0,

      lowRisk: 0,
      mediumRisk: 0,
      highRisk: 0,

      agentStats: [],

      repaymentRate: 0,
      estimatedProfit: 0,
      portfolioHealth: 0,
      defaultRiskLevel: "LOW",
    };
  }
};