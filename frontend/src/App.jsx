import { useState } from "react";
import Login from "./pages/Login";
import UserDashboard from "./pages/UserDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import EngineerDashboard from "./pages/EngineerDashboard";
import TechnicianDashboard from "./pages/TechnicianDashboard";

export default function App() {
  const [role, setRole] = useState(localStorage.getItem("role"));

  if (!role) return <Login setRole={setRole} />;

  if (role === "User") return <UserDashboard setRole={setRole} />;
  if (role === "Admin") return <AdminDashboard setRole={setRole} />;
  if (role === "Engineer") return <EngineerDashboard setRole={setRole} />;
  if (role === "Technician") return <TechnicianDashboard setRole={setRole} />;

  localStorage.clear();
  return <Login setRole={setRole} />;
}
