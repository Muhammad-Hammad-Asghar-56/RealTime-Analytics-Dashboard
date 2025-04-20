import React, { useState } from "react";
import UserApi from "../api/user";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { setUser } from "../redux/reducers/userSlice";

function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await UserApi.login(email, password);
      dispatch(setUser(response.user));
      navigate("/");
    } catch (error) {
      console.error("Login failed:", error);
      setError(error.message || "An error occurred");
    }
  };

  return (
    <div className="min-h-screen  flex justify-center items-center py-10">
      <div className="w-full max-w-md bg-white p-8 border border-gray-600 rounded-lg shadow-lg">
        <h2 className="text-2xl font-semibold text-center text-gray-800 mb-6">
          Login
        </h2>
        {error && (
          <p className="text-red-500 text-sm text-center mb-4">{error}</p>
        )}
        <form onSubmit={handleLogin}>
          <div className="mb-4">
            <label htmlFor="email" className="block text-gray-700">
              Email
            </label>
            <input
              type="email"
              id="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full p-3 mt-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="mb-6">
            <label htmlFor="password" className="block text-gray-700">
              Password
            </label>
            <input
              type="password"
              id="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full p-3 mt-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 !bg-blue-500 text-white font-semibold rounded-md  focus:outline-none focus:ring-2 focus:ring-blue-500">
            Login
          </button>
          <Link
            to="/sign-up"
            className="text-center block w-full mt-4 !text-blue-500">
            Dont have account ? Register
          </Link>
        </form>
      </div>
    </div>
  );
}

export default LoginPage;
