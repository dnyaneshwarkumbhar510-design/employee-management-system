import React, { createContext, useEffect, useState } from "react";
import { getLocalStorage, setLocalStorage } from "../utils/localStorage";

export const AuthContext = createContext(null);

export default function AuthProvider({ children }) {
  const [data, setData] = useState(null);

  useEffect(() => {
    setLocalStorage();
    setData(getLocalStorage());
  }, []);

  const updateEmployeeTasks = (employeeId, updatedTasks) => {
    setData((current) => {
      if (!current) return current;
      const updatedEmployees = current.employees.map((employee) =>
        employee.id === employeeId
          ? { ...employee, tasks: updatedTasks }
          : employee
      );
      localStorage.setItem("employees", JSON.stringify(updatedEmployees));
      return { ...current, employees: updatedEmployees };
    });
  };

  const createTask = (employeeId, task) => {
    setData((current) => {
      if (!current) return current;
      const updatedEmployees = current.employees.map((employee) =>
        employee.id === employeeId
          ? { ...employee, tasks: [...employee.tasks, task] }
          : employee
      );
      localStorage.setItem("employees", JSON.stringify(updatedEmployees));
      return { ...current, employees: updatedEmployees };
    });
  };

  return (
    <AuthContext.Provider
      value={
        data
          ? { ...data, updateEmployeeTasks, createTask }
          : null
      }
    >
      {children}
    </AuthContext.Provider>
  );
}
