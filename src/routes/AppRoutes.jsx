import { Route, Routes } from "react-router-dom";
import AuthLayout from "../components/layout/AuthLayout";
import Login from "../pages/Login";
import VerifyOTP from "../pages/VerifyOTP";
import ResetPassword from "../pages/ResetPassword";
import HomePage from "../pages/HomePage";
import MainLayout from "../components/layout/MainLayout";
import Register from "../pages/Register";
import ForgetPassword from "../pages/ForgetPassword";
import Collections from "../pages/Collections";
import ProtectedRoute from "./ProtectedRoute";

export default function AppRoutes() {
  return (
    <div>
      <Routes>
        <Route path="/auth" element={<AuthLayout />}>
          <Route path="login" element={<Login />} />
          <Route path="register" element={<Register />} />
          <Route path="forget-password" element={<ForgetPassword />} />
          <Route path="verify-otp" element={<VerifyOTP />} />
          <Route path="reset-password" element={<ResetPassword />} />
        </Route>
        <Route element={<ProtectedRoute />}>
          <Route element={<MainLayout />}>
            <Route index element={<HomePage />} />
            <Route path="/home" element={<HomePage />} />
            <Route path="collections/:id" element={<Collections />} />
          </Route>
        </Route>
      </Routes>
    </div>
  );
}
