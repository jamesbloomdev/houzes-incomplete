import React from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";

const PrivateRoute = ({ children }) => {
    const { user, setRedirectPath } = useAuth();
    const location = useLocation();

    if (!user) {
        setRedirectPath(location.pathname); 
        return <Navigate to="/telSignIn" replace />;
    }

    return children;
};

export default PrivateRoute;
