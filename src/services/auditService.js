import { addDoc, collection } from "firebase/firestore";
import { db } from "../firebase/config";

/**
 * AUDIT TRAIL LOGGER
 * This records all admin + system actions
 */
export const logAuditEvent = async ({
  action,
  performedBy,
  targetId,
  metadata = {},
}) => {
  try {
    await addDoc(collection(db, "auditLogs"), {
      action,                 // e.g APPROVE_LOAN, REPAYMENT, REJECT
      performedBy,           // userId / adminId
      targetId,              // loan application ID
      metadata,              // extra info (amount, status, etc.)
      timestamp: new Date(),
    });
  } catch (error) {
    console.error("Audit log error:", error);
  }
};