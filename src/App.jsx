import React, { useContext, useState } from "react";
import { AuthContext } from "./context/AuthProvider";
import LoginPage from "./pages/LoginPage";
import EmployeePage from "./pages/EmployeePage";
import AdminPage from "./pages/AdminPage";

export default function App() {
  const authData = useContext(AuthContext);
  const [session, setSession] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("loggedInUser")) || null;
    } catch {
      return null;
    }
  });

  if (!authData) {
    return <div className="grid min-h-screen place-items-center bg-[#1c1c1c] text-white">Loading...</div>;
  }

  const handleLogin = (email, password) => {
    const normalizedEmail = email.trim().toLowerCase();

    const admin = authData.admin.find(
      (item) => item.email.toLowerCase() === normalizedEmail && item.password === password
    );

    if (admin) {
      const nextSession = { role: "admin", adminId: admin.id };
      localStorage.setItem("loggedInUser", JSON.stringify(nextSession));
      setSession(nextSession);
      return;
    }

    const employee = authData.employees.find(
      (item) => item.email.toLowerCase() === normalizedEmail && item.password === password
    );

    if (employee) {
      const nextSession = { role: "employee", employeeId: employee.id };
      localStorage.setItem("loggedInUser", JSON.stringify(nextSession));
      setSession(nextSession);
      return;
    }

    alert("Invalid email or password");
  };

  const handleLogout = () => {
    localStorage.removeItem("loggedInUser");
    setSession(null);
  };

  if (!session) {
    return <LoginPage handleLogin={handleLogin} />;
  }

  if (session.role === "admin") {
    const admin = authData.admin.find((item) => item.id === session.adminId);
    if (!admin) {
      handleLogout();
      return null;
    }
    return <AdminPage admin={admin} employees={authData.employees} onLogout={handleLogout} />;
  }

  if (session.role === "employee") {
    const employee = authData.employees.find((item) => item.id === session.employeeId);
    if (!employee) {
      handleLogout();
      return null;
    }
    return (
      <EmployeePage
        employee={employee}
        onLogout={handleLogout}
        updateEmployeeTasks={authData.updateEmployeeTasks}
      />
    );
  }

  handleLogout();
  return null;
}
