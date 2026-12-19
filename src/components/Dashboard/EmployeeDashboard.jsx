import React from "react";
import Header from "../other/Header";
import TaskListNumbers from "../other/TaskListNumbers";
import TaskList from "../TaskList/TaskList";
import { getTaskNumbers } from "../../utils/localStorage";

export default function EmployeeDashboard({ data, handleLogout, updateEmployeeTasks }) {
  const tasks = data.tasks || [];
  const taskNumbers = getTaskNumbers(tasks);

  const updateTaskStatus = (taskId, status) => {
    const updatedTasks = tasks.map((task) => {
      if (task.id !== taskId) return task;

      if (status === "accepted") {
        return { ...task, active: true, newTask: false, completed: false, failed: false };
      }
      if (status === "completed") {
        return { ...task, active: false, newTask: false, completed: true, failed: false };
      }
      return { ...task, active: false, newTask: false, completed: false, failed: true };
    });

    updateEmployeeTasks(data.id, updatedTasks);
  };

  return (
    <main className="min-h-screen bg-[#1c1c1c] p-5 sm:p-8 lg:p-10">
      <div className="mx-auto max-w-7xl">
        <Header data={data} handleLogout={handleLogout} />
        <TaskListNumbers taskNumbers={taskNumbers} />
        <TaskList
          tasks={tasks}
          handleAccept={(id) => updateTaskStatus(id, "accepted")}
          handleComplete={(id) => updateTaskStatus(id, "completed")}
          handleFail={(id) => updateTaskStatus(id, "failed")}
        />
      </div>
    </main>
  );
}
