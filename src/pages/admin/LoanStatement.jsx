import { useEffect, useState } from "react";
import { collection, query, where, getDocs } from "firebase/firestore";
import { db } from "../../firebase/config";

function LoanStatement({ loanId }) {
  const [ledger, setLedger] = useState([]);
  const [audit, setAudit] = useState([]);

  /* =========================
     LOAD LEDGER
  ========================= */
  const loadLedger = async () => {
    const q = query(
      collection(db, "repaymentLedger"),
      where("loanId", "==", loanId)
    );

    const snap = await getDocs(q);

    setLedger(
      snap.docs.map((d) => ({ id: d.id, ...d.data() }))
    );
  };

  /* =========================
     LOAD AUDIT
  ========================= */
  const loadAudit = async () => {
    const q = query(
      collection(db, "auditLogs"),
      where("targetId", "==", loanId)
    );

    const snap = await getDocs(q);

    setAudit(
      snap.docs.map((d) => ({ id: d.id, ...d.data() }))
    );
  };

  useEffect(() => {
    if (!loanId) return;
    loadLedger();
    loadAudit();
  }, [loanId]);

  return (
    <div style={{ padding: 20 }}>
      <h2>Loan Statement</h2>

      {/* LEDGER */}
      <h3>Repayment History</h3>
      {ledger.map((l) => (
        <div key={l.id} style={{ marginBottom: 10 }}>
          <p>Amount: {l.amount}</p>
          <p>Balance After: {l.balanceAfterPayment}</p>
          <p>Date: {new Date(l.createdAt?.seconds * 1000).toLocaleString()}</p>
        </div>
      ))}

      {/* AUDIT */}
      <h3>Audit History</h3>
      {audit.map((a) => (
        <div key={a.id} style={{ marginBottom: 10 }}>
          <p>Action: {a.action}</p>
          <p>By: {a.performedBy}</p>
          <p>Date: {new Date(a.timestamp?.seconds * 1000).toLocaleString()}</p>
        </div>
      ))}
    </div>
  );
}

export default LoanStatement;