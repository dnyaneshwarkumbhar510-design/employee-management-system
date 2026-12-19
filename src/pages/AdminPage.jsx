import React from "react";
import AdminDashboard from "../components/Dashboard/AdminDashboard";

export default function AdminPage({ admin, employees, onLogout }) {
  return (
    <AdminDashboard
      data={admin}
      employees={employees}
      handleLogout={onLogout}
    />
  );
}
