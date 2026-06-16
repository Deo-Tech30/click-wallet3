import { addRepaymentRecord } from "./repaymentLedgerService";

import { logAuditEvent } from "./auditService";
import {
  collection,
  addDoc,
  getDocs,
  query,
  where,
  updateDoc,
  doc,
} from "firebase/firestore";

import { db } from "../firebase/config";


/* =========================
   CREATE APPLICATION
========================= */
export const createApplication = async (
  applicationData
) => {
  await addDoc(
    collection(db, "loanApplications"),
    {
      ...applicationData,
      createdAt: new Date(),
      status: "pending",
      totalPaid: 0,
      remainingBalance:
        Number(applicationData.amount || 0),
    }
  );
};

/* =========================
   AGENT APPLICATIONS
========================= */
export const getAgentApplications =
  async (agentId) => {
    const q = query(
      collection(db, "loanApplications"),
      where("agentId", "==", agentId)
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

/* =========================
   ADMIN APPLICATIONS
========================= */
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

/* =========================
   UPDATE STATUS
========================= */
export const updateApplicationStatus =
  async (
    applicationId,
    status,
    extraData = {},
    adminId = "ADMIN"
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

    await logAuditEvent({
      action:
        `STATUS_${status.toUpperCase()}`,
      performedBy: adminId,
      targetId: applicationId,
      metadata: extraData,
    });
  };

/* =========================
   RECORD REPAYMENT
========================= */
export const recordRepayment =
  async (
    applicationId,
    applicationData,
    paymentAmount
  ) => {

    try {

      const newTotalPaid =
        Number(
          applicationData.totalPaid || 0
        ) +
        Number(paymentAmount);

      const newRemainingBalance =
        Number(
          applicationData.amount || 0
        ) -
        newTotalPaid;

      let newStatus =
        applicationData.status;

      if (
        newRemainingBalance <= 0
      ) {
        newStatus = "completed";
      }

      const applicationRef =
        doc(
          db,
          "loanApplications",
          applicationId
        );

      await updateDoc(
        applicationRef,
        {
          totalPaid: newTotalPaid,

          remainingBalance:
            newRemainingBalance <= 0
              ? 0
              : newRemainingBalance,

          status: newStatus,
        }
      );

      await logAuditEvent({
        action: "REPAYMENT",
        performedBy:
          "SYSTEM_REPAYMENT",
        targetId:
          applicationId,
        metadata: {
          paymentAmount,
          newTotalPaid,
          remainingBalance:
            newRemainingBalance,
        },
      });

      await addRepaymentRecord({
  loanId: applicationId,
  amount: paymentAmount,
  balanceAfterPayment: newRemainingBalance <= 0 ? 0 : newRemainingBalance,
  paidBy: applicationData.agentId,
});

    } catch (error) {

      console.error(error);
      throw error;
    }
  };

  