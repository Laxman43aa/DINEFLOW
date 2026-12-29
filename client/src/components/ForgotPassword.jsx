function ForgotPassword({ onLoginClick }) {
  return (
    <div className="min-h-screen bg-[#fffdf7] flex items-center justify-center px-4 py-12">

      <div className="w-full max-w-md">

        {/* Logo */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-[#173f35]">
            Dine<span className="text-[#d99a35]">Flow</span>
          </h1>

          <p className="text-gray-500 mt-2">
            Don't worry! We'll help you recover your account.
          </p>
        </div>

        {/* Forgot Password Card */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-7 sm:p-9">

          <div className="text-center mb-7">

            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-[#173f35]/10 flex items-center justify-center text-3xl">
              🔐
            </div>

            <h2 className="text-2xl font-bold text-[#173f35] mb-2">
              Forgot Password?
            </h2>

            <p className="text-gray-500 text-sm leading-relaxed">
              Enter your registered email address and we'll send you
              instructions to reset your password.
            </p>

          </div>

          <form onSubmit={(e) => e.preventDefault()}>

            {/* Email */}
            <div className="mb-6">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Email Address
              </label>

              <input
                type="email"
                placeholder="Enter your registered email"
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-[#173f35] focus:ring-2 focus:ring-[#173f35]/10 transition"
                required
              />
            </div>

            {/* Reset Button */}
            <button
              type="submit"
              className="w-full bg-[#173f35] text-white py-3 rounded-lg font-semibold hover:bg-[#245647] transition cursor-pointer shadow-md"
            >
              Send Reset Link
            </button>

          </form>

          {/* Back to Login */}
          <div className="text-center mt-7">
            <button
              type="button"
              onClick={onLoginClick}
              className="text-sm font-bold text-[#d99a35] hover:text-[#173f35] transition cursor-pointer"
            >
              ← Back to Login
            </button>
          </div>

        </div>

        {/* Footer */}
        <p className="text-center text-sm text-gray-500 mt-6">
          © 2026 DineFlow. All rights reserved.
        </p>

      </div>

    </div>
  );
}

export default ForgotPassword;