function Navbar({ cartCount, onCartClick }) {
  return (
    <nav className="sticky top-0 z-50 w-full border-b border-[#e9e5d9] bg-[#fffdf7]/95 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-10">

        {/* Logo */}
        <a href="#" className="text-3xl font-bold tracking-tight text-[#173f35]">
          DineFlow<span className="text-[#d99a35]">.</span>
        </a>

        {/* Navigation Links */}
        <div className="hidden items-center gap-9 md:flex">
          <a href="#" className="font-medium text-[#173f35] transition hover:text-[#d99a35]">Home</a>
          <a href="#menu" className="font-medium text-gray-600 transition hover:text-[#d99a35]">Menu</a>
          <a href="#about" className="font-medium text-gray-600 transition hover:text-[#d99a35]">About</a>
          <a href="#gallery" className="font-medium text-gray-600 transition hover:text-[#d99a35]">Gallery</a>
          <a href="#contact" className="font-medium text-gray-600 transition hover:text-[#d99a35]">Contact</a>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-4">
          <button
            onClick={onCartClick}
            className="relative cursor-pointer text-2xl text-[#173f35] transition hover:text-[#d99a35]"
          >
            🛒

            <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-[#d99a35] text-xs font-bold text-white">
              {cartCount}
            </span>
          </button>
          <button className="hidden font-medium text-[#173f35] transition hover:text-[#d99a35] sm:block cursor-pointer">
            Login
          </button>

          <button className="rounded-full bg-[#173f35] px-6 py-3 font-semibold text-white shadow-md transition duration-300 hover:bg-[#245b4c] hover:shadow-lg cursor-pointer">
            Book a Table
          </button>
        </div>

      </div>
    </nav>
  )
}

export default Navbar