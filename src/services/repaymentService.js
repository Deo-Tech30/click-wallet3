import { db } from "../firebase/config";
import {
  collection,
  addDoc,
  getDocs,
  query,
  where,
  orderBy,
  serverTimestamp,
} from "firebase/firestore";

/* =========================
   CREATE REPAYMENT RECORD (FIXED)
========================= */
export const addRepaymentRecord = async (data) => {
  try {
    await addDoc(collection(db, "repaymentHistory"), {
      ...data,

      // 🔥 IMPORTANT FIX: consistent timestamp
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    console.error("Repayment save error:", error);
  }
};

/* =========================
   GET REPAYMENT HISTORY
========================= */
export const getRepaymentHistory = async (applicationId) => {
  try {
    const q = query(
      collection(db, "repaymentHistory"),
      where("applicationId", "==", applicationId),
      orderBy("createdAt", "asc")
    );

    const snapshot = await getDocs(q);

    return snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));
  } catch (error) {
    console.error("History fetch error:", error);
    return [];
  }
};

/* =========================
   GENERATE REPAYMENT SCHEDULE
========================= */
export const generateRepaymentSchedule = (loan) => {
  const amount = Number(loan.amount || 0);
  const duration = Number(loan.durationDays || 30);
  const interestRate = Number(loan.interestRate || 10);

  const interest = (amount * interestRate) / 100;
  const totalRepayable = amount + interest;
  const dailyInstallment = totalRepayable / duration;

  const paid = Number(loan.totalPaid || 0);

  const schedule = [];

  for (let i = 1; i <= duration; i++) {
    schedule.push({
      day: i,
      expectedAmount: dailyInstallment,
      paid: 0,
      remaining: dailyInstallment,
      status: "pending",
    });
  }

  return {
    interest,
    totalRepayable,
    dailyInstallment,
    schedule,
  };
};