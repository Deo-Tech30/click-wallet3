import {
  useEffect,
  useState,
} from "react";

import {
  getDashboardStats,
} from "../../services/dashboardService";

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


function Dashboard() {

  const [stats, setStats] =
    useState(null);


  useEffect(() => {

    loadStats();

  }, []);


  const loadStats =
    async () => {

      try {

        const data =
          await getDashboardStats();

        setStats(data);

      } catch (error) {

        console.error(error);
      }
    };


  if (!stats) {

    return (
      <p>
        Loading Dashboard...
      </p>
    );
  }


  const pieData = [

    {
      name: "Approved",
      value: stats.approvedLoans,
    },

    {
      name: "Active",
      value: stats.activeLoans,
    },

    {
      name: "Completed",
      value: stats.completedLoans,
    },
  ];


  const barData = [

    {
      name: "Applications",
      value: stats.totalApplications,
    },

    {
      name: "Approved",
      value: stats.approvedLoans,
    },

    {
      name: "Active",
      value: stats.activeLoans,
    },

    {
      name: "Completed",
      value: stats.completedLoans,
    },
  ];


  return (

    <div
      style={{
        padding: "30px",
        background: "#f4f6f9",
        minHeight: "100vh",
      }}
    >

      <h1>
        Admin Dashboard
      </h1>


      {/* METRIC CARDS */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(3, 1fr)",
          gap: "20px",
          marginTop: "30px",
        }}
      >

        <div
          style={{
            background: "#fff",
            padding: "20px",
            borderRadius: "10px",
          }}
        >
          <h3>
            Total Applications
          </h3>

          <h1>
            {
              stats.totalApplications
            }
          </h1>
        </div>


        <div
          style={{
            background: "#fff",
            padding: "20px",
            borderRadius: "10px",
          }}
        >
          <h3>
            Approved Loans
          </h3>

          <h1>
            {
              stats.approvedLoans
            }
          </h1>
        </div>


        <div
          style={{
            background: "#fff",
            padding: "20px",
            borderRadius: "10px",
          }}
        >
          <h3>
            Active Loans
          </h3>

          <h1>
            {
              stats.activeLoans
            }
          </h1>
        </div>


        <div
          style={{
            background: "#fff",
            padding: "20px",
            borderRadius: "10px",
          }}
        >
          <h3>
            Completed Loans
          </h3>

          <h1>
            {
              stats.completedLoans
            }
          </h1>
        </div>


        <div
          style={{
            background: "#fff",
            padding: "20px",
            borderRadius: "10px",
          }}
        >
          <h3>
            Total Disbursed
          </h3>

          <h1>
            {
              stats.totalDisbursed
            }
          </h1>
        </div>


        <div
          style={{
            background: "#fff",
            padding: "20px",
            borderRadius: "10px",
          }}
        >
          <h3>
            Total Collected
          </h3>

          <h1>
            {
              stats.totalCollected
            }
          </h1>
        </div>

      </div>

<div
  style={{
    background: "#fff",
    padding: "20px",
    borderRadius: "10px",
    border: "2px solid red",
  }}
>
  <h3>
    Overdue Loans
  </h3>

  <h1>
    {
      stats.overdueLoans
    }
  </h1>
</div>

      {/* CHARTS */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "1fr 1fr",
          gap: "30px",
          marginTop: "40px",
        }}
      >

        {/* PIE CHART */}
        <div
          style={{
            background: "#fff",
            padding: "20px",
            borderRadius: "10px",
            height: "400px",
          }}
        >


          <h2>
            Loan Status Distribution
          </h2>

          <ResponsiveContainer
            width="100%"
            height="90%"
          >

            <PieChart>

              <Pie
                data={pieData}
                dataKey="value"
                outerRadius={120}
                label
              >

                <Cell fill="#0088FE" />
                <Cell fill="#00C49F" />
                <Cell fill="#FFBB28" />

              </Pie>

              <Tooltip />

            </PieChart>

          </ResponsiveContainer>

        </div>


        {/* BAR CHART */}
        <div
          style={{
            background: "#fff",
            padding: "20px",
            borderRadius: "10px",
            height: "400px",
          }}
        >

          <h2>
            Loan Analytics
          </h2>

          <ResponsiveContainer
            width="100%"
            height="90%"
          >

            <BarChart
              data={barData}
            >

              <CartesianGrid
                strokeDasharray="3 3"
              />

              <XAxis dataKey="name" />

              <YAxis />

              <Tooltip />

              <Bar
                dataKey="value"
                fill="#8884d8"
              />

            </BarChart>


{/* AGENT PERFORMANCE SECTION */}
<div
  style={{
    marginTop: "40px",
    background: "#fff",
    padding: "20px",
    borderRadius: "10px",
  }}
>

  <h2>
    Agent Performance
  </h2>

  {
    stats.agentStats.map(agent => (

      <div
        key={agent.agentId}
        style={{
          borderBottom: "1px solid #eee",
          padding: "10px 0",
        }}
      >

        <p>
          <strong>Agent:</strong>{" "}
          {agent.agentId}
        </p>

        <p>
          Total Applications: {agent.total}
        </p>

        <p>
          Approved: {agent.approved}
        </p>

        <p>
          Active: {agent.active}
        </p>

      </div>
    ))
  }

{/* RISK ANALYTICS */}
<div
  style={{
    marginTop: "40px",
    background: "#fff",
    padding: "20px",
    borderRadius: "10px",
  }}
>

  <h2>
    Loan Risk Analytics
  </h2>

  <div
    style={{
      display: "grid",
      gridTemplateColumns: "repeat(3, 1fr)",
      gap: "20px",
    }}
  >

    <div>
      <h3>Low Risk</h3>
      <h1 style={{ color: "green" }}>
        {stats.lowRisk}
      </h1>
    </div>

    <div>
      <h3>Medium Risk</h3>
      <h1 style={{ color: "orange" }}>
        {stats.mediumRisk}
      </h1>
    </div>

    <div>
      <h3>High Risk</h3>
      <h1 style={{ color: "red" }}>
        {stats.highRisk}
      </h1>
    </div>

  </div>

</div>


</div>
          </ResponsiveContainer>

        </div>

      </div>

    </div>
  );
}

export default Dashboard;