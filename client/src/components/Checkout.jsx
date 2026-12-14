function Checkout({ cart, onBack }) {
  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  )

  const deliveryFee = 40
  const total = subtotal + deliveryFee

  return (
    <section className="min-h-screen bg-[#fffdf7] px-6 py-12">
      <div className="mx-auto max-w-7xl">

        <button
          onClick={onBack}
          className="mb-8 cursor-pointer font-semibold text-[#173f35] hover:text-[#d99a35]"
        >
          ← Back to Cart
        </button>

        <div className="mb-10">
          <h1 className="text-4xl font-bold text-[#173f35]">
            Checkout
          </h1>

          <p className="mt-3 text-gray-500">
            Complete your details to place your order.
          </p>
        </div>

        <div className="grid gap-10 lg:grid-cols-3">

          {/* Customer Details */}
          <div className="rounded-3xl bg-white p-8 shadow-sm lg:col-span-2">
            <h2 className="mb-6 text-2xl font-bold text-[#173f35]">
              Delivery Information
            </h2>

            <div className="grid gap-5 sm:grid-cols-2">

              <input
                type="text"
                placeholder="Full Name"
                className="rounded-xl border border-[#e5e1d6] px-5 py-4 outline-none focus:border-[#173f35]"
              />

              <input
                type="tel"
                placeholder="Phone Number"
                className="rounded-xl border border-[#e5e1d6] px-5 py-4 outline-none focus:border-[#173f35]"
              />

              <input
                type="email"
                placeholder="Email Address"
                className="rounded-xl border border-[#e5e1d6] px-5 py-4 outline-none focus:border-[#173f35] sm:col-span-2"
              />

              <textarea
                placeholder="Complete Delivery Address"
                rows="4"
                className="resize-none rounded-xl border border-[#e5e1d6] px-5 py-4 outline-none focus:border-[#173f35] sm:col-span-2"
              />

              <input
                type="text"
                placeholder="City"
                className="rounded-xl border border-[#e5e1d6] px-5 py-4 outline-none focus:border-[#173f35]"
              />

              <input
                type="text"
                placeholder="PIN Code"
                className="rounded-xl border border-[#e5e1d6] px-5 py-4 outline-none focus:border-[#173f35]"
              />

            </div>

            <h2 className="mb-5 mt-10 text-2xl font-bold text-[#173f35]">
              Payment Method
            </h2>

            <div className="space-y-4">

              <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-[#e5e1d6] p-5">
                <input type="radio" name="payment" value="cod" defaultChecked />
                <span className="font-medium text-[#173f35]">
                  Cash on Delivery
                </span>
              </label>

              <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-[#e5e1d6] p-5">
                <input type="radio" name="payment" value="online" />
                <span className="font-medium text-[#173f35]">
                  Online Payment
                </span>
              </label>

            </div>
          </div>

          {/* Order Summary */}
          <div className="h-fit rounded-3xl bg-white p-7 shadow-sm">
            <h2 className="text-2xl font-bold text-[#173f35]">
              Your Order
            </h2>

            <div className="mt-6 space-y-4">
              {cart.map((item) => (
                <div key={item.id} className="flex justify-between gap-3">
                  <span className="text-gray-600">
                    {item.name} × {item.quantity}
                  </span>

                  <span className="font-semibold text-[#173f35]">
                    ₹{item.price * item.quantity}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-6 flex justify-between border-t border-gray-200 pt-5">
              <span className="text-gray-500">Subtotal</span>
              <span className="font-semibold">₹{subtotal}</span>
            </div>

            <div className="mt-4 flex justify-between">
              <span className="text-gray-500">Delivery Fee</span>
              <span className="font-semibold">₹{deliveryFee}</span>
            </div>

            <div className="mt-6 flex justify-between border-t border-gray-200 pt-5">
              <span className="text-lg font-bold text-[#173f35]">
                Total
              </span>

              <span className="text-xl font-bold text-[#d99a35]">
                ₹{total}
              </span>
            </div>

            <button
              type="button"
              className="mt-8 w-full cursor-pointer rounded-full bg-[#173f35] py-4 font-semibold text-white transition duration-300 hover:bg-[#245b4c]"
            >
              Place Order →
            </button>

          </div>
        </div>
      </div>
    </section>
  )
}

export default Checkout