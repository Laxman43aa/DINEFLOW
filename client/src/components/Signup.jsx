import { useState } from "react";

function Signup({ onLoginClick }) {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  return (
    <div className="min-h-screen bg-[#fffdf7] flex items-center justify-center px-4 py-12">

      <div className="w-full max-w-md">

        {/* Logo */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-[#173f35]">
            Dine<span className="text-[#d99a35]">Flow</span>
          </h1>

          <p className="text-gray-500 mt-2">
            Create your account and enjoy delicious food.
          </p>
        </div>

        {/* Signup Card */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-7 sm:p-9">

          <h2 className="text-2xl font-bold text-[#173f35] mb-2">
            Create Account
          </h2>

          <p className="text-gray-500 text-sm mb-7">
            Enter your details to get started.
          </p>

          <form onSubmit={(e) => e.preventDefault()}>

            {/* Full Name */}
            <div className="mb-5">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Full Name
              </label>

              <input
                type="text"
                placeholder="Enter your full name"
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-[#173f35] focus:ring-2 focus:ring-[#173f35]/10 transition"
                required
              />
            </div>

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

            {/* Phone */}
            <div className="mb-5">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Phone Number
              </label>

              <input
                type="tel"
                placeholder="Enter your phone number"
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-[#173f35] focus:ring-2 focus:ring-[#173f35]/10 transition"
                required
              />
            </div>

            {/* Password */}
            <div className="mb-5">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Password
              </label>

              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Create a password"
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

            {/* Confirm Password */}
            <div className="mb-5">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Confirm Password
              </label>

              <div className="relative">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Confirm your password"
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 pr-16 outline-none focus:border-[#173f35] focus:ring-2 focus:ring-[#173f35]/10 transition"
                  required
                />

                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-semibold text-[#173f35] cursor-pointer"
                >
                  {showConfirmPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            {/* Terms */}
            <div className="mb-7">
              <label className="flex items-start gap-2 text-sm text-gray-600 cursor-pointer">
                <input
                  type="checkbox"
                  className="mt-1 accent-[#173f35] cursor-pointer"
                  required
                />

                <span>
                  I agree to the Terms & Conditions and Privacy Policy.
                </span>
              </label>
            </div>

            {/* Signup Button */}
            <button
              type="submit"
              className="w-full bg-[#173f35] text-white py-3 rounded-lg font-semibold hover:bg-[#245647] transition cursor-pointer shadow-md"
            >
              Create Account
            </button>

          </form>

          {/* Login Link */}
          <p className="text-center text-sm text-gray-600 mt-7">
            Already have an account?{" "}

            <button
              type="button"
              onClick={onLoginClick}
              className="font-bold text-[#d99a35] hover:text-[#173f35] transition cursor-pointer"
            >
              Login
            </button>
          </p>

        </div>

        {/* Footer */}
        <p className="text-center text-sm text-gray-500 mt-6">
          © 2026 DineFlow. All rights reserved.
        </p>

      </div>

    </div>
  );
}

export default Signup;