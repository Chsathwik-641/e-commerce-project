import React, { useState } from "react";
import { Eye } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { AuthLayout } from "../layouts/AuthLayout";

const Login: React.FC = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();

    if (email === "test@test.com" && password === "123456") {
      localStorage.setItem("isLoggedIn", "true");
      navigate("/products");
    } else {
      setError("Invalid email or password");
    }
  };

  return (
    <AuthLayout>
      <div className="flex items-center justify-center w-full px-4 sm:px-0">
        <div className="bg-white/90 backdrop-blur-md p-10 rounded-2xl w-full max-w-md border border-white/30 shadow-2xl">
          <h1 className="text-4xl font-extrabold text-center mb-8 text-purple-700">
            Welcome Back
          </h1>

          <form onSubmit={handleLogin}>
            <div className="mb-5">
              <label className=" text-gray-700 font-semibold my-2">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-purple-400 transition duration-300"
                placeholder="Enter your email"
                required
              />
            </div>

            <div className="mb-6 relative">
              <label className=" text-gray-700 font-semibold my-2">
                Password
              </label>
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-purple-400 transition duration-300"
                placeholder="Enter your password"
                required
              />
              <Eye
                className="absolute right-3 top-[42px] cursor-pointer text-gray-500 hover:text-purple-500 transition"
                size={20}
                onClick={() => setShowPassword(!showPassword)}
              />
            </div>

            {error && (
              <p className="text-red-500 text-sm mb-4 text-center">{error}</p>
            )}

            <button
              type="submit"
              className="w-full bg-purple-600 text-white py-3 rounded-lg hover:bg-purple-700 transition duration-300 font-semibold shadow-lg"
            >
              Login
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-gray-700">
              Don't have an account?{" "}
              <Link
                to="/sign-up"
                className="text-purple-600 font-semibold hover:underline"
              >
                Sign Up
              </Link>
            </p>
          </div>
        </div>
      </div>
    </AuthLayout>
  );
};

export default Login;
