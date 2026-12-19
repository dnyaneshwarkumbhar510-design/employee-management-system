import React, { useState } from "react";

export default function CreateTask({ employees, onCreateTask }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [date, setDate] = useState("");
  const [assignedTo, setAssignedTo] = useState("");
  const [category, setCategory] = useState("");

  const submitHandler = (event) => {
    event.preventDefault();
    if (!title.trim() || !description.trim() || !date || !assignedTo || !category.trim()) {
      alert("Please fill all task details");
      return;
    }

    onCreateTask(Number(assignedTo), {
      id: `task-${Date.now()}`,
      active: true,
      newTask: true,
      completed: false,
      failed: false,
      taskTitle: title.trim(),
      taskDescription: description.trim(),
      taskDate: date,
      category: category.trim()
    });

    setTitle("");
    setDescription("");
    setDate("");
    setAssignedTo("");
    setCategory("");
    alert("Task assigned successfully");
  };

  return (
    <form onSubmit={submitHandler} className="mb-10 grid grid-cols-1 gap-4 rounded-2xl border border-gray-700 bg-[#292929] p-5 md:grid-cols-2">
      <h2 className="text-xl font-bold text-white md:col-span-2">Create and Assign Task</h2>

      <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Task title" className="rounded-lg border border-gray-600 bg-[#1c1c1c] p-3 text-white outline-none focus:border-green-500" />
      <input value={category} onChange={(e) => setCategory(e.target.value)} placeholder="Category (e.g. Development)" className="rounded-lg border border-gray-600 bg-[#1c1c1c] p-3 text-white outline-none focus:border-green-500" />
      <textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Task description" rows="3" className="rounded-lg border border-gray-600 bg-[#1c1c1c] p-3 text-white outline-none focus:border-green-500 md:col-span-2" />
      <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="rounded-lg border border-gray-600 bg-[#1c1c1c] p-3 text-white outline-none focus:border-green-500" />
      <select value={assignedTo} onChange={(e) => setAssignedTo(e.target.value)} className="rounded-lg border border-gray-600 bg-[#1c1c1c] p-3 text-white outline-none focus:border-green-500">
        <option value="">Assign to employee</option>
        {employees.map((employee) => <option key={employee.id} value={employee.id}>{employee.firstName}</option>)}
      </select>

      <button type="submit" className="rounded-lg bg-green-600 px-5 py-3 font-semibold text-white hover:bg-green-700 md:col-span-2">
        Create Task
      </button>
    </form>
  );
}
