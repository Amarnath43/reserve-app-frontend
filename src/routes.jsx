import { Routes, Route } from "react-router-dom";
import ProtectedRoute from "./components/layout/ProtectedRoute";
import PublicOnlyRoute from "./components/layout/PublicOnlyRoute";

// Pages
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";

import Book from "./pages/Book";
import MyReservations from "./pages/MyReservations";
import Admin from "./pages/Admin";

const AppRoutes = () => {
  return (
    <Routes>

      {/* 🌍 Public-only routes (non-logged-in users) */}
      <Route element={<PublicOnlyRoute />}>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} /> 
      </Route>


      <Route element={<ProtectedRoute allowedRoles={["USER"]} />}>
        <Route path="/book" element={<Book />} />
        <Route path="/reservations" element={<MyReservations />} />
      </Route> 

      
      <Route element={<ProtectedRoute allowedRoles={["ADMIN"]} />}>
        <Route path="/admin" element={<Admin />} />
      </Route> 

    </Routes>
  );
};

export default AppRoutes;
