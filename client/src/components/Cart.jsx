function Cart({ cart, onBack, onIncrease, onDecrease, onRemove, onCheckout }) {
  const totalAmount = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  )

  return (
    <section className="min-h-screen bg-[#fffdf7] px-6 py-12">
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <div className="mb-10">
          <button
            onClick={onBack}
            className="mb-6 cursor-pointer font-semibold text-[#173f35] hover:text-[#d99a35]"
          >
            ← Back to Menu
          </button>

          <h1 className="text-4xl font-bold text-[#173f35]">
            Your Shopping Cart
          </h1>

          <p className="mt-3 text-gray-500">
            Review your delicious selections before checkout.
          </p>
        </div>

        {cart.length === 0 ? (
          <div className="rounded-3xl bg-white p-12 text-center shadow-sm">
            <div className="mb-4 text-6xl">🛒</div>
            <h2 className="text-2xl font-bold text-[#173f35]">
              Your Cart is Empty
            </h2>
            <p className="mt-3 text-gray-500">
              Looks like you haven't added anything yet.
            </p>
          </div>
        ) : (
          <div className="grid gap-10 lg:grid-cols-3">

            {/* Cart Items */}
            <div className="space-y-5 lg:col-span-2">
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col gap-5 rounded-3xl bg-white p-5 shadow-sm sm:flex-row sm:items-center"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-28 w-full rounded-2xl object-cover sm:w-32"
                  />

                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-[#173f35]">
                      {item.name}
                    </h3>

                    <p className="mt-2 font-semibold text-[#d99a35]">
                      ₹{item.price}
                    </p>

                    <div className="mt-3 flex items-center gap-3">
                      <button onClick={() => onDecrease(item.id)}
                        className="h-8 w-8 cursor-pointer rounded-full border border-[#e5e1d6] text-lg font-semibold text-[#173f35] transition hover\:bg-[#eaf0e8]"   >
                        −
                      </button>

                      &#x20; <span className="font-semibold text-[#173f35]">
                        {item.quantity}   </span>

                      <button
                        onClick={() => onIncrease(item.id)}
                        className="h-8 w-8 cursor-pointer rounded-full bg-[#173f35] text-lg font-semibold text-white transition hover\:bg-[#245b4c]" >
                        +

                        &#x20; </button>
                    </div>
                    <button
                      onClick={() => onRemove(item.id)}
                      className="mt-3 cursor-pointer text-sm font-semibold text-red-500 transition hover:text-red-700"
                    >
                      🗑 Remove Item
                    </button>

                  </div>

                  <p className="text-lg font-bold text-[#173f35]">
                    ₹{item.price * item.quantity}
                  </p>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div className="h-fit rounded-3xl bg-white p-7 shadow-sm">
              <h2 className="text-2xl font-bold text-[#173f35]">
                Order Summary
              </h2>

              <div className="mt-6 flex justify-between border-b border-gray-200 pb-4">
                <span className="text-gray-500">Subtotal</span>
                <span className="font-semibold">₹{totalAmount}</span>
              </div>

              <div className="mt-4 flex justify-between">
                <span className="text-gray-500">Delivery Fee</span>
                <span className="font-semibold">₹40</span>
              </div>

              <div className="mt-6 flex justify-between border-t border-gray-200 pt-5">
                <span className="text-lg font-bold text-[#173f35]">
                  Total
                </span>
                <span className="text-xl font-bold text-[#d99a35]">
                  ₹{totalAmount + 40}
                </span>
              </div>

              <button
                onClick={onCheckout}
                className="mt-8 w-full cursor-pointer rounded-full bg-[#173f35] py-4 font-semibold text-white transition duration-300 hover:bg-[#245b4c]"
              >
                Proceed to Checkout →
              </button>
            </div>

          </div>
        )}
      </div>
    </section>
  )
}

export default Cart