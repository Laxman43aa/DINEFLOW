import { useState } from "react";

function Login({ onSignupClick, onForgotPasswordClick, onLoginSuccess }) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="min-h-screen bg-[#fffdf7] flex items-center justify-center px-4 py-12">

      <div className="w-full max-w-md">

        {/* Logo */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-[#173f35]">
            Dine<span className="text-[#d99a35]">Flow</span>
          </h1>

          <p className="text-gray-500 mt-2">
            Welcome back! Please login to your account.
          </p>
        </div>

        {/* Login Card */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-7 sm:p-9">

          <h2 className="text-2xl font-bold text-[#173f35] mb-2">
            Login
          </h2>

          <p className="text-gray-500 text-sm mb-7">
            Enter your details to continue.
          </p>

          <form
            onSubmit={(e) => {
              e.preventDefault()
              onLoginSuccess()
            }}
          >

            {/* Email */}
            <div className="mb-5">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Email Address
              </label>

              <input
                type="email"
                placeholder="Enter your email"
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-[#173f35] focus:ring-2 focus:ring-[#173f35]/10 transition"
                required
              />
            </div>

            {/* Password */}
            <div className="mb-4">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Password
              </label>

              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 pr-16 outline-none focus:border-[#173f35] focus:ring-2 focus:ring-[#173f35]/10 transition"
                  required
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-semibold text-[#173f35] cursor-pointer"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            {/* Remember Me & Forgot Password */}
            <div className="flex items-center justify-between gap-3 mb-7">

              <label className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer">
                <input
                  type="checkbox"
                  className="accent-[#173f35] cursor-pointer"
                />
                Remember Me
              </label>

              <button
                type="button"
                onClick={onForgotPasswordClick}
                className="text-sm font-semibold text-[#d99a35] hover:text-[#173f35] transition cursor-pointer"
              >
                Forgot Password?
              </button>

            </div>

            {/* Login Button */}
            <button
              type="submit"
              className="w-full bg-[#173f35] text-white py-3 rounded-lg font-semibold hover:bg-[#245647] transition cursor-pointer shadow-md"
            >
              Login
            </button>

          </form>

          {/* Signup Link */}
          <p className="text-center text-sm text-gray-600 mt-7">
            Don't have an account?{" "}

            <button
              type="button"
              onClick={onSignupClick}
              className="font-bold text-[#d99a35] hover:text-[#173f35] transition cursor-pointer"
            >
              Create Account
            </button>
          </p>

        </div>

        {/* Back to Home */}
        <p className="text-center mt-6">
          <span className="text-sm text-gray-500">
            © 2026 DineFlow. All rights reserved.
          </span>
        </p>

      </div>

    </div>
  );
}

export default Login;