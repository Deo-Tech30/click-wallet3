import { useAuth } from "../context/AuthContext";
import { Navigate } from "react-router-dom";

function AgentLayout({ children }) {

  const { currentUser, userProfile, loading, authReady } = useAuth();

  console.log(
    "AgentLayout:",
    loading,
    authReady,
    currentUser?.email,
    userProfile
  );

  console.log("USER PROFILE:", userProfile);

  if (loading || !authReady) {
    return <p>Loading session...</p>;
  }

  // 2. NOT LOGGED IN
  if (!currentUser) {
    return <Navigate to="/" replace />;
  }

  // 3. PROFILE NOT READY YET → DO NOT REDIRECT
  if (userProfile === null || userProfile === undefined) {
    return <p>Loading role...</p>;
  }

  // 4. ROLE CHECK (SAFE)
  const allowedRoles = ["agent", "trader"];

  if (!allowedRoles.includes(userProfile?.role)) {
    return <Navigate to="/" replace />;
  }

  // 5. ALLOW ACCESS
  return <div>{children}</div>;
}

export default AgentLayout;