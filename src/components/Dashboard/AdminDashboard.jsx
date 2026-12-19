import React, { useContext } from "react";
import Header from "../other/Header";
import CreateTask from "../other/CreateTask";
import AllTask from "../other/AllTask";
import { AuthContext } from "../../context/AuthProvider";

export default function AdminDashboard({ data, employees, handleLogout }) {
  const authData = useContext(AuthContext);

  return (
    <main className="min-h-screen bg-[#1c1c1c] p-5 sm:p-8 lg:p-10">
      <div className="mx-auto max-w-7xl">
        <Header data={data} handleLogout={handleLogout} />
        <CreateTask employees={employees} onCreateTask={authData.createTask} />
        <AllTask employees={employees} />
      </div>
    </main>
  );
}
