import { addDoc, collection } from "firebase/firestore";
import { db } from "../firebase/config";

/* =========================
   REPAYMENT LEDGER LOGGER
========================= */
export const addRepaymentRecord = async ({
  loanId,
  amount,
  balanceAfterPayment,
  paidBy,
}) => {
  try {
    await addDoc(collection(db, "repaymentLedger"), {
      loanId,
      amount,
      balanceAfterPayment,
      paidBy,
      createdAt: new Date(),
      type: "REPAYMENT",
    });
  } catch (error) {
    console.error("Repayment ledger error:", error);
  }
};