// routes/ProtectedRoute.jsx
import { Navigate, Outlet } from "react-router-dom";

const ProtectedRoute = () => {
    const isLoggedIn = localStorage.getItem("user");

    if (!isLoggedIn) {
        return <Navigate to="/LogInPage" replace />;
    }

    return <Outlet />;
};

export default ProtectedRoute;

