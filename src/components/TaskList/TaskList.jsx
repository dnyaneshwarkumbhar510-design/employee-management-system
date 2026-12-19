import React from "react";
import NewTask from "./NewTask";
import AcceptTask from "./AcceptTask";
import CompleteTask from "./CompleteTask";
import FailedTask from "./FailedTask";

export default function TaskList({ tasks, handleAccept, handleComplete, handleFail }) {
  if (!tasks.length) {
    return <p className="mt-10 rounded-xl border border-dashed border-gray-600 p-8 text-center text-gray-400">No tasks assigned yet.</p>;
  }

  return (
    <section className="mt-10">
      <h2 className="mb-4 text-xl font-bold text-white">My Tasks</h2>
      <div className="flex gap-5 overflow-x-auto pb-5">
        {tasks.map((task) => {
          if (task.newTask) {
            return <NewTask key={task.id} data={task} onAccept={handleAccept} />;
          }
          if (task.active && !task.newTask) {
            return <AcceptTask key={task.id} data={task} onComplete={handleComplete} onFail={handleFail} />;
          }
          if (task.completed) {
            return <CompleteTask key={task.id} data={task} />;
          }
          if (task.failed) {
            return <FailedTask key={task.id} data={task} />;
          }
          return null;
        })}
      </div>
    </section>
  );
}
