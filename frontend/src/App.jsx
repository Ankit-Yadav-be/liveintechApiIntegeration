import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login.jsx";
import Signup from "./pages/SignUp.jsx";
import Dashboard from "./pages/DashBoard.jsx";
import IfscDashboard from "./pages/IfscDashboard.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />

      <Route
        path="/"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/ifsc"
        element={
          <ProtectedRoute>
            <IfscDashboard /> 
          </ProtectedRoute>
        }
      />
    </Routes>
  );
};

export default AppRoutes;
