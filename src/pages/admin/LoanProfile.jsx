import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../../firebase/config";

function LoanProfile() {
  const { id } = useParams(); // loanId from URL
  const [loan, setLoan] = useState(null);

  useEffect(() => {
    const loadLoan = async () => {
      try {
        const ref = doc(db, "loanApplications", id);
        const snap = await getDoc(ref);

        if (snap.exists()) {
          setLoan({ id: snap.id, ...snap.data() });
        }
      } catch (error) {
        console.error(error);
      }
    };

    loadLoan();
  }, [id]);

  if (!loan) {
    return <p style={{ padding: 20 }}>Loading loan...</p>;
  }

  return (
    <div style={{ padding: 20, background: "#f4f6f9", minHeight: "100vh" }}>
      <h1>Loan Profile</h1>

      {/* LOAN SUMMARY */}
      <div style={{ background: "#fff", padding: 20, marginBottom: 20 }}>
        <h2>Loan Details</h2>

        <p><strong>Amount:</strong> {loan.amount}</p>
        <p><strong>Purpose:</strong> {loan.purpose}</p>
        <p><strong>Status:</strong> {loan.status}</p>
        <p><strong>Total Paid:</strong> {loan.totalPaid || 0}</p>
        <p><strong>Remaining:</strong> {loan.remainingBalance || 0}</p>
      </div>

      {/* PLACEHOLDER: REPAYMENTS */}
      <div style={{ background: "#fff", padding: 20, marginBottom: 20 }}>
        <h2>Repayment History</h2>
        <p>Coming next (ledger integration)</p>
      </div>

      {/* PLACEHOLDER: AUDIT */}
      <div style={{ background: "#fff", padding: 20 }}>
        <h2>Audit Trail</h2>
        <p>Coming next (audit logs integration)</p>
      </div>
    </div>
  );
}

export default LoanProfile;