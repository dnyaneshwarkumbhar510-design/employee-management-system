import React from "react";

export default function TaskListNumbers({ taskNumbers }) {
  const cards = [
    { number: taskNumbers.newTask, title: "New Tasks", color: "bg-blue-600" },
    { number: taskNumbers.completed, title: "Completed Tasks", color: "bg-emerald-600" },
    { number: taskNumbers.accepted, title: "Accepted Tasks", color: "bg-yellow-600" },
    { number: taskNumbers.failed, title: "Failed Tasks", color: "bg-red-600" }
  ];

  return (
    <section className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map((card) => (
        <div key={card.title} className={`${card.color} rounded-xl px-6 py-7 shadow-lg`}>
          <h2 className="text-4xl font-bold text-white">{card.number}</h2>
          <p className="mt-2 text-lg font-semibold text-white">{card.title}</p>
        </div>
      ))}
    </section>
  );
}
