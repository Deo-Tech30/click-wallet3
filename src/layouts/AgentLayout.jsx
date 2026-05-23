import { useAuth } from "../context/AuthContext";
import { Navigate } from "react-router-dom";

function AgentLayout({ children }) {
  const { currentUser, userProfile, loading } = useAuth();

  console.log("USER PROFILE:", userProfile);

  // 1. WAIT FOR AUTH
  if (loading) {
    return <p>Loading session...</p>;
  }

  // 2. NOT LOGGED IN
  if (!currentUser) {
    return <Navigate to="/" />;
  }

  // 3. WAIT FOR PROFILE
  if (!userProfile || !userProfile.role) {
    return <p>Loading role...</p>;
  }

  // 4. ROLE CHECK (UPDATED FOR YOUR TESTING)
  const allowedRoles = ["agent", "trader"];

  if (!allowedRoles.includes(userProfile.role)) {
    return <Navigate to="/" />;
  }

  // 5. ALLOW ACCESS
  return <div>{children}</div>;
}

export default AgentLayout;