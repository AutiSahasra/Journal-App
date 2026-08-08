import { Navigate } from "react-router-dom";

// Checks if a JWT exists in localStorage.
// If yes, allows access to the protected page.
// If no, redirects to /login.
function ProtectedRoute({ children }) {
  const token = localStorage.getItem("token");
  if (!token) {
    return <Navigate to="/login" replace />;
  }
  return children;
}

export default ProtectedRoute;
