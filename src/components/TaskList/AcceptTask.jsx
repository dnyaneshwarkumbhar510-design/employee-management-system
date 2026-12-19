import React from "react";

export default function AcceptTask({ data, onComplete, onFail }) {
  return (
    <article className="w-[290px] shrink-0 rounded-xl bg-yellow-500 p-5 shadow-lg">
      <div className="flex items-center justify-between gap-2">
        <span className="rounded bg-yellow-900 px-3 py-1 text-xs font-semibold text-white">{data.category}</span>
        <span className="text-xs font-medium text-black">{data.taskDate}</span>
      </div>
      <h3 className="mt-5 text-xl font-bold text-black">{data.taskTitle}</h3>
      <p className="mt-2 min-h-16 text-sm text-black">{data.taskDescription}</p>
      <div className="mt-5 flex flex-col gap-2">
        <button onClick={() => onComplete(data.id)} className="w-full rounded-lg bg-green-700 px-3 py-2 font-semibold text-white hover:bg-green-800">
          Mark as Completed
        </button>
        <button onClick={() => onFail(data.id)} className="w-full rounded-lg bg-red-700 px-3 py-2 font-semibold text-white hover:bg-red-800">
          Mark as Failed
        </button>
      </div>
    </article>
  );
}
