import { useEffect, useState } from "react";

import { useAuth } from "../../context/AuthContext";

import {
  createApplication,
  getAgentApplications,
} from "../../services/loanApplicationService";


function Applications() {

  const { currentUser } = useAuth();

  const [amount, setAmount] = useState("");
  const [purpose, setPurpose] = useState("");
  const [durationDays, setDurationDays] = useState("");
  const [incomeSource, setIncomeSource] = useState("");

  const [applications, setApplications] = useState([]);

  const loadApplications = async () => {

    if (!currentUser) return;

    try {

      const data =
        await getAgentApplications(
          currentUser.uid
        );

      setApplications(data);

    } catch (error) {

      console.error(error);
    }
  };


  useEffect(() => {

    loadApplications();

  }, [currentUser]);


  const handleSubmit =
    async () => {

      if (!currentUser) return;

      try {

        await createApplication({

          amount:
            Number(amount),

          purpose,

          durationDays:
            Number(durationDays),

          incomeSource,

          agentId:
            currentUser.uid,

          status:
            "pending",
        });

        totalPaid:
  0,

remainingBalance;
  Number(amount),

        alert(
          "Application Submitted"
        );

        status:
  "pending",

totalPaid;
  0,

remainingBalance;
  Number(amount),

startDate;
  new Date().toISOString(),

dueDate;
  new Date(
    Date.now() +
    Number(durationDays)
    * 24
    * 60
    * 60
    * 1000
  ).toISOString(),

        setAmount("");
        setPurpose("");
        setDurationDays("");
        setIncomeSource("");

        loadApplications();

      } catch (error) {

        console.error(error);
      }
    };


  return (

    <div
      style={{
        padding: "20px",
      }}
    >

      <h1>
        Loan Applications
      </h1>

      <div
        style={{
          background: "#f5f5f5",
          padding: "20px",
          borderRadius: "10px",
          marginBottom: "30px",
        }}
      >

        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) =>
            setAmount(e.target.value)
          }
        />

        <br />
        <br />

        <input
          type="text"
          placeholder="Purpose"
          value={purpose}
          onChange={(e) =>
            setPurpose(e.target.value)
          }
        />

        <br />
        <br />

        <input
          type="number"
          placeholder="Duration Days"
          value={durationDays}
          onChange={(e) =>
            setDurationDays(
              e.target.value
            )
          }
        />

        <br />
        <br />

        <input
          type="text"
          placeholder="Income Source"
          value={incomeSource}
          onChange={(e) =>
            setIncomeSource(
              e.target.value
            )
          }
        />

        <br />
        <br />

        <button
          onClick={handleSubmit}
        >
          Submit Application
        </button>

      </div>


      <h2>
        My Applications
      </h2>

      {
        applications.map((app) => (

          <div
            key={app.id}
            style={{
              border: "1px solid #ddd",
              padding: "15px",
              marginBottom: "15px",
              borderRadius: "10px",
            }}
          >

            <p>
              Amount:
              {" "}
              {app.amount}
            </p>

            <p>
              Purpose:
              {" "}
              {app.purpose}
            </p>

            <p>
              Duration:
              {" "}
              {app.durationDays} Days
            </p>

            <p>
              Income Source:
              {" "}
              {app.incomeSource}
            </p>

            <p>
              Status:
              {" "}
              {app.status}
            </p>

          </div>
        ))
      }

    </div>
  );
}

export default Applications;