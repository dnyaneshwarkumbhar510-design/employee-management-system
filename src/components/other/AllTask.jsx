import React from "react";

export default function AllTask({ employees }) {
  return (
    <section className="overflow-hidden rounded-2xl border border-gray-700 bg-[#292929]">
      <div className="border-b border-gray-700 p-5">
        <h2 className="text-xl font-bold text-white">All Employee Tasks</h2>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[700px] text-left text-sm text-gray-200">
          <thead className="bg-[#202020] text-gray-300">
            <tr>
              <th className="p-4">Employee</th>
              <th className="p-4">Task</th>
              <th className="p-4">Category</th>
              <th className="p-4">Due date</th>
              <th className="p-4">Status</th>
            </tr>
          </thead>
          <tbody>
            {employees.flatMap((employee) =>
              (employee.tasks || []).map((task) => {
                const status = task.completed ? "Completed" : task.failed ? "Failed" : task.newTask ? "New" : "Accepted";
                return (
                  <tr key={task.id} className="border-t border-gray-700">
                    <td className="p-4 font-semibold">{employee.firstName}</td>
                    <td className="p-4">{task.taskTitle}</td>
                    <td className="p-4">{task.category}</td>
                    <td className="p-4">{task.taskDate}</td>
                    <td className="p-4">
                      <span className={`rounded-full px-3 py-1 text-xs font-semibold ${status === "Completed" ? "bg-green-900 text-green-200" : status === "Failed" ? "bg-red-900 text-red-200" : status === "New" ? "bg-blue-900 text-blue-200" : "bg-yellow-900 text-yellow-200"}`}>
                        {status}
                      </span>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
