import React, { useState } from "react";
import { Eye } from "lucide-react";
import { Link } from "react-router-dom";
import { AuthLayout } from "../layouts/AuthLayout";

const SignUp: React.FC = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [password, setPassword] = useState("");

  const constraints = [
    {
      label: "At least 8 characters",
      test: (pw: string) => pw.length >= 8,
    },
    {
      label: "At least 1 uppercase letter",
      test: (pw: string) => /[A-Z]/.test(pw),
    },
    {
      label: "At least 1 lowercase letter",
      test: (pw: string) => /[a-z]/.test(pw),
    },
    {
      label: "At least 1 number",
      test: (pw: string) => /[0-9]/.test(pw),
    },
    {
      label: "At least 1 special character (!@#$%^&*)",
      test: (pw: string) => /[!@#$%^&*]/.test(pw),
    },
  ];

  return (
    <AuthLayout>
      <div className="flex items-center justify-center w-full px-4 sm:px-0">
        <div className="bg-white/90 backdrop-blur-md p-10 rounded-2xl w-full max-w-md border border-white/30 shadow-2xl">
          <h1 className="text-4xl font-extrabold text-center mb-8 text-purple-700">
            Create Account
          </h1>

          <div className="mb-5">
            <label className="block text-gray-700 font-semibold mb-2">
              Name
            </label>
            <input
              type="text"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-purple-400 transition duration-300"
              placeholder="Enter your name"
            />
          </div>

          <div className="mb-5">
            <label className="block text-gray-700 font-semibold mb-2">
              Email
            </label>
            <input
              type="email"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-purple-400 transition duration-300"
              placeholder="Enter your email"
            />
          </div>

          <div className="mb-6 relative">
            <label className="block text-gray-700 font-semibold mb-2">
              Password
            </label>
            <input
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-purple-400 transition duration-300"
              placeholder="Enter your password"
            />
            <Eye
              className="absolute right-3 top-[42px] cursor-pointer text-gray-500 hover:text-purple-500 transition"
              size={20}
              onClick={() => setShowPassword(!showPassword)}
            />

            <ul className="text-sm mt-3 space-y-1">
              {constraints.map((c, idx) => (
                <li
                  key={idx}
                  className={`flex items-center space-x-2 ${
                    c.test(password) ? "text-green-600" : "text-red-500"
                  }`}
                >
                  <span>{c.label}</span>
                </li>
              ))}
            </ul>
          </div>

          <button
            className="w-full bg-purple-600 text-white py-3 rounded-lg hover:bg-purple-700 transition duration-300 font-semibold shadow-lg"
            disabled={!constraints.every((c) => c.test(password))}
          >
            Sign Up
          </button>

          <div className="mt-6 text-center">
            <p className="text-gray-700">
              Already have an account?{" "}
              <Link
                to="/"
                className="text-purple-600 font-semibold hover:underline"
              >
                Login
              </Link>
            </p>
          </div>
        </div>
      </div>
    </AuthLayout>
  );
};

export default SignUp;
