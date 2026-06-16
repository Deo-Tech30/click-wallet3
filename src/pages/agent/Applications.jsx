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

  // NEW: search + filter states
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  /* =========================
     LOAD APPLICATIONS
  ========================= */
  const loadApplications = async () => {
    try {
      if (!currentUser) return;

      const data = await getAgentApplications(currentUser.uid);
      setApplications(data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    loadApplications();
  }, [currentUser]);

  /* =========================
     SUBMIT APPLICATION
  ========================= */
  const handleSubmit = async () => {
    try {
      if (!amount || !purpose || !durationDays || !incomeSource) {
        alert("Fill all fields");
        return;
      }

      await createApplication({
        amount: Number(amount),
        purpose,
        durationDays: Number(durationDays),
        incomeSource,
        agentId: currentUser.uid,
      });

      alert("Application Submitted");

      setAmount("");
      setPurpose("");
      setDurationDays("");
      setIncomeSource("");

      loadApplications();
    } catch (error) {
      console.error(error);
    }
  };

  /* =========================
     FILTER + SEARCH LOGIC (SAFE UI ONLY)
  ========================= */
  const filteredApplications = applications.filter((app) => {
    const matchesSearch =
      app.purpose?.toLowerCase().includes(search.toLowerCase()) ||
      String(app.amount).includes(search);

    const matchesStatus =
      statusFilter === "all" || app.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  return (
    <div
      style={{
        padding: "20px",
        background: "#f4f6f9",
        minHeight: "100vh",
      }}
    >
      <h1>Loan Applications</h1>

      {/* =========================
          FORM
      ========================= */}
      <div
        style={{
          background: "#fff",
          padding: "20px",
          borderRadius: "12px",
          marginBottom: "30px",
        }}
      >
        <h2>Submit New Application</h2>

        <input
          type="number"
          placeholder="Loan Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          style={{ width: "100%", padding: "12px" }}
        />

        <br /><br />

        <input
          type="text"
          placeholder="Purpose"
          value={purpose}
          onChange={(e) => setPurpose(e.target.value)}
          style={{ width: "100%", padding: "12px" }}
        />

        <br /><br />

        <input
          type="number"
          placeholder="Duration Days"
          value={durationDays}
          onChange={(e) => setDurationDays(e.target.value)}
          style={{ width: "100%", padding: "12px" }}
        />

        <br /><br />

        <input
          type="text"
          placeholder="Income Source"
          value={incomeSource}
          onChange={(e) => setIncomeSource(e.target.value)}
          style={{ width: "100%", padding: "12px" }}
        />

        <br /><br />

        <button
          onClick={handleSubmit}
          style={{ padding: "12px 20px", cursor: "pointer" }}
        >
          Submit Application
        </button>
      </div>

      {/* =========================
          SEARCH + FILTER UI
      ========================= */}
      <div
        style={{
          background: "#fff",
          padding: "15px",
          marginBottom: "20px",
          display: "flex",
          gap: "10px",
        }}
      >
        <input
          type="text"
          placeholder="Search by purpose or amount..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ flex: 1, padding: "10px" }}
        />

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          style={{ padding: "10px" }}
        >
          <option value="all">All</option>
          <option value="pending">Pending</option>
          <option value="approved">Approved</option>
          <option value="active">Active</option>
          <option value="completed">Completed</option>
        </select>
      </div>

      {/* =========================
          APPLICATION LIST
      ========================= */}
      <div>
        <h2>My Applications</h2>

        {filteredApplications.length === 0 ? (
          <p>No applications found</p>
        ) : (
          filteredApplications.map((app) => (
            <div
              key={app.id}
              style={{
                background: "#fff",
                padding: "20px",
                marginBottom: "20px",
                borderRadius: "12px",
              }}
            >
              <p><strong>Amount:</strong> {app.amount}</p>
              <p><strong>Purpose:</strong> {app.purpose}</p>
              <p><strong>Duration:</strong> {app.durationDays} Days</p>
              <p><strong>Income Source:</strong> {app.incomeSource}</p>
              <p><strong>Status:</strong> {app.status}</p>
              <p>
                <strong>Remaining Balance:</strong>{" "}
                {Number(app.remainingBalance || 0)}
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Applications;