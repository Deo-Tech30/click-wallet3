import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  Link,
} from "react-router-dom";

import { useState } from "react";

import { useAuth } from "./context/AuthContext";

import {
  loginUser,
  logoutUser,
} from "./services/authService";

import ProtectedRoute from "./routes/ProtectedRoute";

import AdminLayout from "./layouts/AdminLayout";

import Dashboard from "./pages/admin/Dashboard";
import Markets from "./pages/admin/Markets";
import Agents from "./pages/admin/Agents";


function Home() {

  const {
    currentUser,
    userProfile,
  } = useAuth();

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
        padding: "20px",
      }}
    >

      <h1>
        CLIC-WALLET
      </h1>

      {
        currentUser ? (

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
              {userProfile?.role}
            </p>

            <button
              onClick={logoutUser}
            >
              Logout
            </button>

            <br />
            <br />

            <Link to="/admin">
              Go To Admin Panel
            </Link>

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
        )
      }

    </div>
  );
}


function App() {

  return (

    <BrowserRouter>

      <Routes>

        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/admin"
          element={
            <ProtectedRoute
              allowedRole="admin"
            >
              <AdminLayout>
                <Dashboard />
              </AdminLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/markets"
          element={
            <ProtectedRoute
              allowedRole="admin"
            >
              <AdminLayout>
                <Markets />
              </AdminLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/agents"
          element={
            <ProtectedRoute
              allowedRole="admin"
            >
              <AdminLayout>
                <Agents />
              </AdminLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="*"
          element={<Navigate to="/" />}
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;