import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute({ children, allowedRole }) {

  const { currentUser, userProfile } = useAuth();

  // WAIT FOR AUTH TO LOAD
  if (currentUser && !userProfile) {
    return <p>Loading...</p>;
  }

  // NOT LOGGED IN
  if (!currentUser) {
    return <Navigate to="/" />;
  }

  // ROLE CHECK
  if (allowedRole && userProfile?.role !== allowedRole) {
    return (
      <div style={{ padding: "20px" }}>
        <h1>Access Denied</h1>
        <p>Your role: {userProfile?.role}</p>
        <p>Required role: {allowedRole}</p>
      </div>
    );
  }

  return children;
}