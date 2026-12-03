import { Route, Routes } from "react-router-dom";
import AuthLayout from "../layout/AuthLayout";
import Dashboard from "../pages/Dashboard";
import Login from "../pages/Login";
import Register from "../pages/Register";

const AppRoutes = () => {
  return (
    <>
      <Routes>
        <Route element={<AuthLayout />}>
          
          
          <Route path="/dashboard" element={<Dashboard/>} />
        </Route>
        
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register/>} />
       </Routes>
    </>
  );
};

export default AppRoutes;