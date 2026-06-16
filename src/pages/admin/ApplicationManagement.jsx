import { addRepaymentRecord } from "../../services/repaymentService";
import { useAuth } from "../../context/AuthContext";
import { useEffect, useState } from "react";

import {
  getAllApplications,
  updateApplicationStatus,
} from "../../services/loanApplicationService";

function ApplicationManagement() {
  const [applications, setApplications] = useState([]);
  const { currentUser } = useAuth();

  // =========================
  // LOAD APPLICATIONS
  // =========================
  const loadApplications = async () => {
    try {
      const data = await getAllApplications();
      setApplications(data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    loadApplications();
  }, []);

  // =========================
  // STATUS ACTIONS
  // =========================
  const handleApprove = async (id) => {
    await updateApplicationStatus(id, "approved", {}, currentUser?.uid);
    loadApplications();
  };

  const handleReject = async (id) => {
    await updateApplicationStatus(id, "rejected", {}, currentUser?.uid);
    loadApplications();
  };

  const handleActivate = async (id) => {
    await updateApplicationStatus(id, "active", {}, currentUser?.uid);
    loadApplications();
  };

  const handleComplete = async (id) => {
    await updateApplicationStatus(id, "completed", {}, currentUser?.uid);
    loadApplications();
  };

  // =========================
  // BANKING CALCULATIONS
  // =========================
  const INTEREST_RATE = 0.1;

  const calculateInterest = (amount) => amount * INTEREST_RATE;

  const calculateTotalDue = (amount) =>
    amount + calculateInterest(amount);

  const getRepaymentSchedule = (app) => {
    const totalDue = calculateTotalDue(app.amount || 0);
    const paid = Number(app.totalPaid || 0);
    const remaining = totalDue - paid;

    return { totalDue, paid, remaining };
  };

  const isOverdue = (app) =>
    app.status !== "completed" &&
    app.dueDate &&
    new Date(app.dueDate) < new Date();

  // =========================
  // REPAYMENT ENGINE (FIXED)
  // =========================
  const handleRepayment = async (app) => {
    try {
      if (app.status === "completed") {
        alert("Loan already completed");
        return;
      }

      const payment = Number(app.repaymentInput || 0);

      if (payment <= 0) {
        alert("Enter valid repayment");
        return;
      }

      const schedule = getRepaymentSchedule(app);

      const newTotalPaid = schedule.paid + payment;

      if (newTotalPaid > schedule.totalDue) {
        alert("Payment exceeds total due (including interest)");
        return;
      }

      const newBalance = schedule.totalDue - newTotalPaid;

      let newStatus = app.status;

      if (newBalance <= 0) {
        newStatus = "completed";
      }

      // SAVE REPAYMENT HISTORY
      await addRepaymentRecord({
        applicationId: app.id,
        amount: payment,
        recordedBy: currentUser?.uid || "SYSTEM",
        type: "REPAYMENT",
      });

      // UPDATE LOAN
      await updateApplicationStatus(
        app.id,
        newStatus,
        {
          totalPaid: newTotalPaid,
          remainingBalance: newBalance,
        },
        currentUser?.uid
      );

      alert("Repayment Recorded");
      loadApplications();
    } catch (error) {
      console.error(error);
    }
  };

  // =========================
  // STATUS COLORS
  // =========================
  const getStatusColor = (status) => {
    switch (status) {
      case "approved":
        return "#2196f3";
      case "active":
        return "#ff9800";
      case "completed":
        return "#4caf50";
      case "rejected":
        return "#f44336";
      default:
        return "#999";
    }
  };

  // =========================
  // UI
  // =========================
  return (
    <div style={{ padding: 20, background: "#f4f6f9", minHeight: "100vh" }}>
      <h1>Application Management</h1>

      {applications.length === 0 ? (
        <p>No applications found</p>
      ) : (
        applications.map((app) => {
          const schedule = getRepaymentSchedule(app);

          return (
            <div
              key={app.id}
              style={{
                background: "#fff",
                padding: 20,
                marginBottom: 20,
                borderRadius: 12,
                border: isOverdue(app) ? "2px solid red" : "1px solid #ddd",
              }}
            >
              <p><strong>Amount:</strong> {app.amount}</p>
              <p><strong>Purpose:</strong> {app.purpose}</p>
              <p><strong>Duration:</strong> {app.durationDays} Days</p>

              <hr />

              <p><strong>Total Due:</strong> {schedule.totalDue}</p>
              <p><strong>Paid:</strong> {schedule.paid}</p>
              <p><strong>Remaining:</strong> {schedule.remaining}</p>

              <p>
                <strong>Status:</strong>{" "}
                <span style={{
                  background: getStatusColor(app.status),
                  color: "#fff",
                  padding: "4px 10px",
                  borderRadius: 20
                }}>
                  {app.status}
                </span>
              </p>

              <br />

              <button onClick={() => handleApprove(app.id)}>Approve</button>{" "}
              <button onClick={() => handleReject(app.id)}>Reject</button>{" "}
              <button onClick={() => handleActivate(app.id)}>Activate</button>{" "}
              <button onClick={() => handleComplete(app.id)}>Complete</button>

              <br /><br />

              <input
                type="number"
                placeholder="Repayment Amount"
                onChange={(e) => (app.repaymentInput = e.target.value)}
              />

              <button onClick={() => handleRepayment(app)}>
                Record Repayment
              </button>
            </div>
          );
        })
      )}
    </div>
  );
}

export default ApplicationManagement;