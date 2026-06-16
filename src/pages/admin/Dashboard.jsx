import { useEffect, useState } from "react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

import { collection, onSnapshot } from "firebase/firestore";
import { db } from "../../firebase/config";

function Dashboard() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  /* =========================
     REAL-TIME LISTENER (SAFE)
  ========================= */
  useEffect(() => {
    console.log("📡 Dashboard listener starting...");

    const unsub = 
    onSnapshot(collection(db, "loanApplications"), (snapshot) => {
   
 const data = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));

        console.log("🔥 LIVE UPDATE:", data.length, "records");

        setApplications(data);
        setLoading(false);
      },
      (error) => {
        console.error("❌ Firestore error:", error);
        setLoading(false);
      }
    );

    return () => {
      console.log("🧹 Dashboard listener cleanup");
      unsub();
    };
  }, []);

  const safe = (v) => Number(v || 0);

  /* =========================
     DERIVED STATS
  ========================= */
  const totalApplications = applications.length;

  const approvedLoans = applications.filter(
    (a) => a.status === "approved"
  ).length;

  const activeLoans = applications.filter(
    (a) => a.status === "active"
  ).length;

  const completedLoans = applications.filter(
    (a) => a.status === "completed"
  ).length;

  const overdueLoans = applications.filter(
    (a) =>
      a.status !== "completed" &&
      a.dueDate &&
      new Date(a.dueDate) < new Date()
  ).length;

  const totalDisbursed = applications.reduce(
    (sum, a) => sum + safe(a.amount),
    0
  );

  const totalCollected = applications.reduce(
    (sum, a) => sum + safe(a.totalPaid),
    0
  );

  const pieData = [
    { name: "Approved", value: approvedLoans },
    { name: "Active", value: activeLoans },
    { name: "Completed", value: completedLoans },
  ];

  const barData = [
    { name: "Applications", value: totalApplications },
    { name: "Approved", value: approvedLoans },
    { name: "Active", value: activeLoans },
    { name: "Completed", value: completedLoans },
  ];

  if (loading) {
    return <p style={{ padding: 20 }}>Loading dashboard...</p>;
  }

  return (
    <div style={{ padding: 30, background: "#f4f6f9" }}>
      <h1>Admin Dashboard (LIVE)</h1>

      {/* CARDS */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3,1fr)",
          gap: 20,
        }}
      >
        <Card title="Applications" value={totalApplications} />
        <Card title="Approved" value={approvedLoans} />
        <Card title="Active" value={activeLoans} />
        <Card title="Completed" value={completedLoans} />
        <Card title="Disbursed" value={totalDisbursed} />
        <Card title="Collected" value={totalCollected} />
      </div>

      {/* OVERDUE */}
      <div
        style={{
          marginTop: 20,
          background: "#fff",
          padding: 20,
        }}
      >
        <h3>Overdue Loans</h3>
        <h2>{overdueLoans}</h2>
      </div>

      {/* CHARTS */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 30,
          marginTop: 30,
        }}
      >
        <div style={{ background: "#fff", padding: 20, height: 400 }}>
          <h2>Loan Distribution</h2>

          <ResponsiveContainer width="100%" height="90%">
            <PieChart>
              <Pie data={pieData} dataKey="value" outerRadius={120} label>
                <Cell fill="#0088FE" />
                <Cell fill="#00C49F" />
                <Cell fill="#FFBB28" />
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div style={{ background: "#fff", padding: 20, height: 400 }}>
          <h2>Loan Analytics</h2>

          <ResponsiveContainer width="100%" height="90%">
            <BarChart data={barData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="value" fill="#8884d8" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

/* =========================
   CARD COMPONENT
========================= */
function Card({ title, value }) {
  return (
    <div style={{ background: "#fff", padding: 15 }}>
      <h4>{title}</h4>
      <h2>{value}</h2>
    </div>
  );
}

export default Dashboard;