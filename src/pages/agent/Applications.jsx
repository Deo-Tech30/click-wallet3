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

  const load = async () => {
    if (!currentUser) return;
    const data = await getAgentApplications(currentUser.uid);
    setApplications(data);
  };

  useEffect(() => {
    load();
  }, [currentUser]);

  const submit = async () => {
    if (!currentUser) return;

    await createApplication({
      amount: Number(amount),
      purpose,
      durationDays: Number(durationDays),
      incomeSource,
      agentId: currentUser.uid,
    });

    setAmount("");
    setPurpose("");
    setDurationDays("");
    setIncomeSource("");

    load();
  };

  return (
    <div style={{ padding: "20px" }}>

      <h1>Loan Applications</h1>

      <input
        type="number"
        placeholder="Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />

      <br /><br />

      <input
        type="text"
        placeholder="Purpose"
        value={purpose}
        onChange={(e) => setPurpose(e.target.value)}
      />

      <br /><br />

      <input
        type="number"
        placeholder="Duration Days"
        value={durationDays}
        onChange={(e) => setDurationDays(e.target.value)}
      />

      <br /><br />

      <input
        type="text"
        placeholder="Income Source"
        value={incomeSource}
        onChange={(e) => setIncomeSource(e.target.value)}
      />

      <br /><br />

      <button onClick={submit}>
        Submit Application
      </button>

      <hr />

      {applications.map((app) => (
        <div key={app.id} style={{ marginBottom: "10px" }}>
          <p>Amount: {app.amount}</p>
          <p>Purpose: {app.purpose}</p>
          <p>Duration: {app.durationDays}</p>
          <p>Income: {app.incomeSource}</p>
          <p>Status: {app.status}</p>
        </div>
      ))}

    </div>
  );
}

export default Applications;