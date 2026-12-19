import React from "react";

export default function Header({ data, handleLogout }) {
  return (
    <header className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <p className="text-lg text-gray-300">Hello,</p>
        <h1 className="text-3xl font-bold text-white">{data?.firstName || "User"} 👋</h1>
      </div>
      <button
        onClick={handleLogout}
        className="rounded-lg bg-red-600 px-5 py-2.5 font-semibold text-white transition hover:bg-red-700"
      >
        Log Out
      </button>
    </header>
  );
}
