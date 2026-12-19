import React from "react";

export default function NewTask({ data, onAccept }) {
  return (
    <article className="w-[290px] shrink-0 rounded-xl bg-blue-600 p-5 shadow-lg">
      <div className="flex items-center justify-between gap-2">
        <span className="rounded bg-blue-900 px-3 py-1 text-xs font-semibold text-white">{data.category}</span>
        <span className="text-xs text-white">{data.taskDate}</span>
      </div>
      <h3 className="mt-5 text-xl font-bold text-white">{data.taskTitle}</h3>
      <p className="mt-2 min-h-16 text-sm text-blue-50">{data.taskDescription}</p>
      <button onClick={() => onAccept(data.id)} className="mt-5 w-full rounded-lg bg-white px-3 py-2 font-semibold text-blue-700 hover:bg-blue-50">
        Accept Task
      </button>
    </article>
  );
}
