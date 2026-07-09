import { Navigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { getToken } from "../api/auth";

export default function ProtectedRoute({ children }) {
  const [authorized, setAuthorized] = useState(false);

  useEffect(() => {
    const token = getToken();
    setAuthorized(Boolean(token));
  }, []);

  if (!authorized) {
    return <Navigate to="/" replace />;
  }

  return children;
}

