import { enrichLoan } from "../../utils/loanEnrichment";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import { doc, getDoc } from "firebase/firestore";
import { db } from "../../firebase/config";

import {
  getRepaymentHistory,
  generateRepaymentSchedule,
} from "../../services/repaymentService";

function LoanDetails() {
  const { loanId } = useParams();

  const [loan, setLoan] = useState(null);
  const [history, setHistory] = useState([]);
  const [scheduleData, setScheduleData] = useState(null);

  // =========================
  // LEDGER ENGINE (MOVED UP — FIX 1)
  // =========================
  const buildLoanLedger = (history, loan) => {
    const interestRate = 0.1;

    const loanAmount = Number(loan.amount || 0);
    const interest = loanAmount * interestRate;
    const totalDue = loanAmount + interest;

    let runningBalance = totalDue;

    return history
      .sort((a, b) => {
        const aTime = a.createdAt?.seconds || 0;
        const bTime = b.createdAt?.seconds || 0;
        return aTime - bTime;
      })
      .map((entry) => {
        const amount = Number(entry.amount || 0);

        runningBalance -= amount;

        return {
          ...entry,
          interestSnapshot: interest,
          totalDueSnapshot: totalDue,
          balanceAfter: runningBalance < 0 ? 0 : runningBalance,
          type: entry.type || "REPAYMENT",
          isOverpaid: runningBalance < 0,
        };
      });
  };

  // =========================
  // LOAD LOAN
  // =========================
  useEffect(() => {
    if (loanId) loadLoan();
  }, [loanId]);

  const loadLoan = async () => {
    try {
      const loanRef = doc(db, "loanApplications", loanId);
      const snapshot = await getDoc(loanRef);

      console.log("Loan Exists:", snapshot.exists());
      console.log("Loan ID:", loanId);

      if (!snapshot.exists()) {
        setLoan(null);
        return;
      }

      const loanData = {
        id: snapshot.id,
        ...snapshot.data(),
      };

      // SAFE ENRICHMENT
      const enriched = enrichLoan(loanData || {});

      setLoan(enriched);

      const repayments = await getRepaymentHistory(loanId);

      // LEDGER APPLY
      const ledger = buildLoanLedger(repayments || [], loanData);

      setHistory(ledger);

      const schedule = generateRepaymentSchedule(enriched);
      setScheduleData(schedule);

    } catch (error) {
      console.error(error);
    }
  };

  // =========================
  // SAFE LOADING STATE (FIX 2)
  // =========================
  if (!loan) {
    return <div style={{ padding: 20 }}>Loading Loan...</div>;
  }

  // =========================
  // UI
  // =========================
  return (
    <div
      style={{
        padding: "20px",
        background: "#f4f6f9",
        minHeight: "100vh",
      }}
    >
      <h1>Loan Details</h1>

      {/* LOAN INFO */}
      <div
        style={{
          background: "#fff",
          padding: "20px",
          marginBottom: "20px",
          borderRadius: "10px",
        }}
      >
        <h2>Loan Information</h2>

        <p><strong>ID:</strong> {loan.id}</p>
        <p><strong>Amount:</strong> {loan.amount}</p>
        <p><strong>Status:</strong> {loan.status}</p>
        <p><strong>Total Paid:</strong> {loan.totalPaid || 0}</p>
        <p><strong>Remaining Balance:</strong> {loan.remainingBalance || 0}</p>
        <p><strong>Duration:</strong> {loan.durationDays} Days</p>
      </div>

      {/* SCHEDULE */}
      {scheduleData && (
        <div
          style={{
            background: "#fff",
            padding: "20px",
            marginBottom: "20px",
            borderRadius: "10px",
          }}
        >
          <h2>Repayment Schedule</h2>

          <p><strong>Interest:</strong> {scheduleData.interest}</p>
          <p><strong>Total Repayable:</strong> {scheduleData.totalRepayable}</p>
          <p><strong>Daily Installment:</strong> {scheduleData.dailyInstallment}</p>
        </div>
      )}

      {/* LEDGER */}
      <div
        style={{
          background: "#fff",
          padding: "20px",
          borderRadius: "10px",
        }}
      >
        <h2>Repayment Ledger</h2>

        {history.length === 0 ? (
          <p>No repayments recorded</p>
        ) : (
          history.map((item) => (
            <div
              key={item.id}
              style={{
                borderBottom: "1px solid #eee",
                padding: "10px 0",
              }}
            >
              <p>
                <strong>Date:</strong>{" "}
                {item.createdAt?.seconds
                  ? new Date(item.createdAt.seconds * 1000).toLocaleString()
                  : "N/A"}
              </p>

              <p><strong>Type:</strong> {item.type}</p>
              <p><strong>Amount:</strong> {item.amount}</p>
              <p><strong>Interest Snapshot:</strong> {item.interestSnapshot}</p>
              <p><strong>Balance After:</strong> {item.balanceAfter}</p>

              {item.isOverpaid && (
                <p style={{ color: "red" }}>
                  OVERPAYMENT WARNING
                </p>
              )}

              <p><strong>Recorded By:</strong> {item.recordedBy}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default LoanDetails;