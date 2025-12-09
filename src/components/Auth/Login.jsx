import React, { useState } from "react";
const Login = () => {
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  const input = {
    email: email,
    password: password,
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    localStorage.setItem("l", JSON.stringify(input));
    console.log("Email is :", email);
    console.log("Password is :", password);
    setEmail("");
    setPassword("");
  };

  return (
    <div className="h-screen flex items-center justify-center">
      <div className="p-8 rounded-xl bg-gray-800 shadow-lg w-[350px]">
        <h1 className="text-center text-white text-xl font-semibold mb-6">
          Login
        </h1>
        <form onSubmit={handleSubmit}>
          <input
            name="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            type="email"
            placeholder="Enter your email"
            className="w-full mb-4 px-4 py-2 rounded-full bg-gray-700 text-white outline-none"
          />

          <input
            required
            name="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            type="password"
            placeholder="Enter your password"
            className="w-full mb-4 px-4 py-2 rounded-full bg-gray-700 text-white outline-none"
          />

          <button className="w-full py-2 bg-blue-600 hover:bg-blue-700 rounded-full text-white font-semibold cursor-pointer">
            Log In
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
