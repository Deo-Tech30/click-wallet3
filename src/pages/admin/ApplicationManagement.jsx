import { useEffect, useState } from "react";

import {
  getAllApplications,
  updateApplicationStatus,
} from "../../services/loanApplicationService";


function ApplicationManagement() {

  const [applications, setApplications] =
    useState([]);


  /* =========================
     LOAD APPLICATIONS
  ========================= */
  const loadApplications =
    async () => {

      try {

        const data =
          await getAllApplications();

        setApplications(data);

      } catch (error) {

        console.error(error);
      }
    };


  useEffect(() => {

    loadApplications();

  }, []);


  /* =========================
     STATUS ACTIONS
  ========================= */
  const handleApprove =
    async (id) => {

      await updateApplicationStatus(
        id,
        "approved"
      );

      loadApplications();
    };


  const handleReject =
    async (id) => {

      await updateApplicationStatus(
        id,
        "rejected"
      );

      loadApplications();
    };


  const handleActivate =
    async (id) => {

      await updateApplicationStatus(
        id,
        "active"
      );

      loadApplications();
    };


  const handleComplete =
    async (id) => {

      await updateApplicationStatus(
        id,
        "completed"
      );

      loadApplications();
    };


  /* =========================
     REPAYMENT ENGINE
  ========================= */
  const handleRepayment =
    async (app) => {

      try {

        if (
          app.status === "completed"
        ) {

          alert(
            "Loan already completed"
          );

          return;
        }

        const payment =
          Number(
            app.repaymentInput || 0
          );

        if (payment <= 0) {

          alert(
            "Enter valid repayment"
          );

          return;
        }

        const currentPaid =
          Number(
            app.totalPaid || 0
          );

        const loanAmount =
          Number(
            app.amount || 0
          );

        const newTotalPaid =
          currentPaid + payment;

        if (
          newTotalPaid > loanAmount
        ) {

          alert(
            "Payment exceeds loan balance"
          );

          return;
        }

        const newBalance =
          loanAmount -
          newTotalPaid;

        let newStatus =
          app.status;

        if (newBalance <= 0) {

          newStatus =
            "completed";
        }

        await updateApplicationStatus(
          app.id,
          newStatus,
          {
            totalPaid:
              newTotalPaid,

            remainingBalance:
              newBalance,
          }
        );

        alert(
          "Repayment Recorded"
        );

        loadApplications();

      } catch (error) {

        console.error(error);
      }
    };


  /* =========================
     STATUS COLORS
  ========================= */
  const getStatusColor =
    (status) => {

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


  return (

    <div
      style={{
        padding: "20px",
        background: "#f4f6f9",
        minHeight: "100vh",
      }}
    >

      <h1>
        Application Management
      </h1>


      {(applications || []).length === 0 ? (

        <p>
          No applications found
        </p>

      ) : (

        applications.map((app) => {

          const isOverdue =
            app.status !== "completed"
            &&
            app.dueDate
            &&
            new Date(app.dueDate)
            < new Date();

          return (

            <div
              key={app.id}
              style={{
                background: "#fff",

                border:
                  isOverdue
                    ? "2px solid red"
                    : "1px solid #ddd",

                padding: "20px",

                marginBottom: "20px",

                borderRadius: "12px",
              }}
            >

              <p>
                <strong>
                  Amount:
                </strong>
                {" "}
                {app.amount}
              </p>

              <p>
                <strong>
                  Purpose:
                </strong>
                {" "}
                {app.purpose}
              </p>

              <p>
                <strong>
                  Duration:
                </strong>
                {" "}
                {app.durationDays}
                {" "}
                Days
              </p>

              <p>
                <strong>
                  Income Source:
                </strong>
                {" "}
                {app.incomeSource}
              </p>

              <p>
                <strong>
                  Agent ID:
                </strong>
                {" "}
                {app.agentId}
              </p>

              <p>
                <strong>
                  Total Paid:
                </strong>
                {" "}
                {Number(
                  app.totalPaid || 0
                )}
              </p>

              <p>
                <strong>
                  Remaining Balance:
                </strong>
                {" "}
                {Number(
                  app.remainingBalance || 0
                )}
              </p>

              <p>
                <strong>
                  Due Date:
                </strong>
                {" "}
                {
                  app.dueDate
                    ? new Date(
                        app.dueDate
                      ).toLocaleDateString()
                    : "N/A"
                }
              </p>

              <p>

                <strong>
                  Status:
                </strong>

                {" "}

                <span
                  style={{
                    background:
                      getStatusColor(
                        app.status
                      ),

                    color: "#fff",

                    padding:
                      "4px 10px",

                    borderRadius:
                      "20px",
                  }}
                >
                  {app.status}
                </span>

              </p>


              {isOverdue && (

                <p
                  style={{
                    color: "red",
                    fontWeight: "bold",
                  }}
                >
                  OVERDUE LOAN
                </p>
              )}


              <br />

              <button
                onClick={() =>
                  handleApprove(
                    app.id
                  )
                }
              >
                Approve
              </button>

              {" "}

              <button
                onClick={() =>
                  handleReject(
                    app.id
                  )
                }
              >
                Reject
              </button>

              {" "}

              <button
                onClick={() =>
                  handleActivate(
                    app.id
                  )
                }
              >
                Activate
              </button>

              {" "}

              <button
                onClick={() =>
                  handleComplete(
                    app.id
                  )
                }
              >
                Complete
              </button>


              <br />
              <br />

              <input
                type="number"
                placeholder="Repayment Amount"

                onChange={(e) =>
                  app.repaymentInput =
                    e.target.value
                }

                style={{
                  padding: "10px",
                }}
              />

              {" "}

              <button
                onClick={() =>
                  handleRepayment(
                    app
                  )
                }
              >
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