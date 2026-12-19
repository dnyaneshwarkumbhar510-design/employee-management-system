import React from "react";

export default function CompleteTask({ data }) {
  return (
    <article className="w-[290px] shrink-0 rounded-xl bg-emerald-600 p-5 shadow-lg">
      <div className="flex items-center justify-between gap-2">
        <span className="rounded bg-emerald-900 px-3 py-1 text-xs font-semibold text-white">{data.category}</span>
        <span className="text-xs text-white">{data.taskDate}</span>
      </div>
      <h3 className="mt-5 text-xl font-bold text-white">{data.taskTitle}</h3>
      <p className="mt-2 min-h-16 text-sm text-emerald-50">{data.taskDescription}</p>
      <div className="mt-5 rounded-lg bg-emerald-800 px-3 py-2 text-center font-semibold text-white">Completed ✓</div>
    </article>
  );
}
