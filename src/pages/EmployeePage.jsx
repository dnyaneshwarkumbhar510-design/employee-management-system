import React from "react";
import EmployeeDashboard from "../components/Dashboard/EmployeeDashboard";

export default function EmployeePage({ employee, onLogout, updateEmployeeTasks }) {
  return (
    <EmployeeDashboard
      data={employee}
      handleLogout={onLogout}
      updateEmployeeTasks={updateEmployeeTasks}
    />
  );
}
