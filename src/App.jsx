import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useNavigate,
} from "react-router-dom";

import { useState } from "react";

import { useAuth } from "./context/AuthContext";

import {
  loginUser,
  logoutUser,
} from "./services/authService";

/* LAYOUTS */
import AdminLayout from "./layouts/AdminLayout";
import AgentLayout from "./layouts/AgentLayout";

/* ADMIN */
import Dashboard from "./pages/admin/Dashboard";
import Markets from "./pages/admin/Markets";
import Agents from "./pages/admin/Agents";
import ApplicationManagement from "./pages/admin/ApplicationManagement";

/* AGENT */
import Offers from "./pages/agent/Offers";
import Traders from "./pages/agent/Traders";
import Applications from "./pages/agent/Applications";
import AuditTrail from "./pages/admin/AuditTrail";
import LoanDetails from "./pages/admin/LoanDetails";

/* =========================
   HOME PAGE
========================= */
function Home() {

  const navigate = useNavigate();

  const { currentUser, userProfile } =
    useAuth();

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");


  const handleLogin =
    async () => {

      try {

        await loginUser(
          email,
          password
        );

      } catch (error) {

        console.error(error);
      }
    };


  return (

    <div
      style={{
        padding: "40px",
      }}
    >

      <h1>
        CLIC-WALLET
      </h1>


      {currentUser ? (

        <div>

          <h2>
            Logged In
          </h2>

          <p>
            Email:
            {" "}
            {currentUser.email}
          </p>

          <p>
            Role:
            {" "}
            {userProfile?.role || "loading..."}
          </p>

          <button
            onClick={logoutUser}
          >
            Logout
          </button>

          <br />
          <br />


          {userProfile?.role === "admin" && (

            <button
              onClick={() =>
                navigate("/admin")
              }
            >
              Go To Admin Panel
            </button>
          )}


          {userProfile?.role === "agent" && (

            <button
              onClick={() =>
                navigate("/agent/offers")
              }
            >
              Go To Agent Panel
            </button>
          )}

        </div>

      ) : (

        <div>

          <h2>
            Login
          </h2>

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
          />

          <br />
          <br />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) =>
              setPassword(e.target.value)
            }
          />

          <br />
          <br />

          <button
            onClick={handleLogin}
          >
            Login
          </button>

        </div>
      )}

    </div>
  );
}


/* =========================
   APP ROUTES
========================= */
function App() {

  return (

    <BrowserRouter>

      <Routes>

        {/* HOME */}
        <Route
          path="/"
          element={<Home />}
        />

        {/* ADMIN */}
        <Route
          path="/admin"
          element={
            <AdminLayout>
              <Dashboard />
            </AdminLayout>
          }
        />

        <Route
          path="/admin/markets"
          element={
            <AdminLayout>
              <Markets />
            </AdminLayout>
          }
        />

        <Route
          path="/admin/agents"
          element={
            <AdminLayout>
              <Agents />
            </AdminLayout>
          }
        />

        <Route
          path="/admin/applications"
          element={
            <AdminLayout>
              <ApplicationManagement />
            </AdminLayout>
          }
        />
<Route
  path="/admin/loan/:loanId"
  element={
    <AdminLayout>
      <LoanDetails />
    </AdminLayout>
  }
/>


        {/* AGENT */}
        <Route
          path="/agent/offers"
          element={
            <AgentLayout>
              <Offers />
            </AgentLayout>
          }
        />

        <Route
          path="/agent/traders"
          element={
            <AgentLayout>
              <Traders />
            </AgentLayout>
          }
        />

        <Route
          path="/agent/applications"
          element={
            <AgentLayout>
              <Applications />
            </AgentLayout>
          }
        />

        <Route
  path="/admin/audit"
  element={
    <AdminLayout>
      <AuditTrail />
    </AdminLayout>
  }
/>

        {/* FALLBACK */}
        <Route
          path="*"
          element={<Navigate to="/" />}
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;