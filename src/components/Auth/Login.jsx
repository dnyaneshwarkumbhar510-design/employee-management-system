import React, { useState } from "react";

export default function Login({ handleLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const submitHandler = (event) => {
    event.preventDefault();
    if (!email.trim() || !password.trim()) {
      alert("Please enter email and password");
      return;
    }
    handleLogin(email, password);
  };

  return (
    <main className="grid min-h-screen place-items-center bg-[#1c1c1c] px-4">
      <form
        onSubmit={submitHandler}
        className="w-full max-w-md rounded-2xl border border-gray-700 bg-[#292929] p-8 shadow-xl"
      >
        <h1 className="mb-2 text-3xl font-bold text-white">EMS Login</h1>
        <p className="mb-7 text-sm text-gray-400">Sign in to your account</p>

        <label className="mb-2 block text-sm text-gray-200">Email</label>
        <input
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="Enter your email"
          className="mb-5 w-full rounded-lg border border-gray-600 bg-[#1c1c1c] px-4 py-3 text-white outline-none focus:border-green-500"
        />

        <label className="mb-2 block text-sm text-gray-200">Password</label>
        <input
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          placeholder="Enter password"
          className="mb-6 w-full rounded-lg border border-gray-600 bg-[#1c1c1c] px-4 py-3 text-white outline-none focus:border-green-500"
        />

        <button
          type="submit"
          className="w-full rounded-lg bg-green-600 py-3 font-semibold text-white transition hover:bg-green-700"
        >
          Login
        </button>

        <div className="mt-6 border-t border-gray-600 pt-5">
          <h3 className="mb-3 text-center font-semibold text-white">
            Explore Live Demo
          </h3>

          {/* Admin Demo */}
          <button
            type="button"
            onClick={() => handleLogin("admin@gmail.com", "123")}
            className="mb-3 w-full rounded-lg bg-blue-600 py-3 font-semibold text-white transition hover:bg-blue-700"
          >
            Explore Admin Dashboard
          </button>

          {/* Employee Demo */}
          <button
            type="button"
            onClick={() => handleLogin("employee1@gmail.com", "123")}
            className="w-full rounded-lg bg-green-600 py-3 font-semibold text-white transition hover:bg-green-700"
          >
            Explore Employee Dashboard
          </button>
        </div>

        {/* <div className="mt-6 rounded-lg bg-[#202020] p-3 text-xs leading-6 text-gray-400">
          <p><b className="text-gray-200">Admin:</b> admin@gmail.com / 123</p>
          <p><b className="text-gray-200">Employees:</b> employee1@gmail.com to employee5@gmail.com / 123</p>
        </div> */}
      </form>
    </main>
  );
}
