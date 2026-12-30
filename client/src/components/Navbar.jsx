import { useState } from "react"

function Navbar({ cartCount, onCartClick, onNavigate, onLoginClick, onProfileClick, isLoggedIn, onAdminPreviewClick }) {
  const [menuOpen, setMenuOpen] = useState(false)

  const navLinks = [
    { name: "Home", link: "#" },
    { name: "Menu", link: "#menu" },
    { name: "About", link: "#about" },
    { name: "Gallery", link: "#gallery" },
    { name: "Contact", link: "#contact" },
  ]

  return (
    <>
      <nav className="sticky top-0 z-50 w-full border-b border-[#e9e5d9] bg-[#fffdf7]/95 backdrop-blur-md">

        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 md:h-20 lg:px-10">

          {/* Logo */}
          <a
            href="#"
            className="text-2xl font-bold tracking-tight text-[#173f35] md:text-3xl"
          >
            DineFlow<span className="text-[#d99a35]">.</span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-9 md:flex">
            {navLinks.map((item, index) => (
              <a
                key={item.name}
                href={item.link}
                onClick={(e) => {
                  e.preventDefault()
                  onNavigate(item.link)
                }}
                className={`font-medium transition hover:text-[#d99a35] ${index === 0 ? "text-[#173f35]" : "text-gray-600"
                  }`}
              >
                {item.name}
              </a>
            ))}
          </div>

          {/* Desktop Actions */}
          <div className="hidden items-center gap-4 md:flex">

            <button
              onClick={onCartClick}
              className="relative cursor-pointer text-2xl text-[#173f35] transition hover:text-[#d99a35]"
            >
              🛒
              <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-[#d99a35] text-xs font-bold text-white">
                {cartCount}
              </span>
            </button>

            <button
              onClick={isLoggedIn ? onProfileClick : onLoginClick}
              className="cursor-pointer font-medium text-[#173f35] transition hover:text-[#d99a35]"
            >
              {isLoggedIn ? "Profile" : "Login"}
            </button>
            <button
              onClick={onAdminPreviewClick}
              className="bg-[#d99a35] text-white px-4 py-2 rounded-lg font-semibold hover:bg-[#c48728] transition cursor-pointer"
            >
              Admin Preview
            </button>
            <a
              href="#reservation"
              className="rounded-full bg-[#173f35] px-6 py-3 font-semibold text-white shadow-md transition duration-300 hover:bg-[#245b4c] hover:shadow-lg"
              onClick={(e) => {
                e.preventDefault()
                onNavigate("#reservation")
              }}
            >
              Book a Table
            </a>

          </div>

          {/* Mobile Actions */}
          <div className="flex items-center gap-4 md:hidden">

            {/* Cart */}
            <button
              onClick={onCartClick}
              className="relative cursor-pointer text-2xl text-[#173f35]"
            >
              🛒

              <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-[#d99a35] text-xs font-bold text-white">
                {cartCount}
              </span>
            </button>

            {/* Login */}
            <button
              onClick={isLoggedIn ? onProfileClick : onLoginClick}
              className="cursor-pointer text-sm font-semibold text-[#173f35]"
            >
              {isLoggedIn ? "Profile" : "Login"}
            </button>
            <button
              onClick={onAdminPreviewClick}
              className="bg-[#d99a35] text-white px-3 py-2 rounded-lg text-sm font-semibold cursor-pointer"
            >
              Admin
            </button>
            {/* Hamburger */}
            <button
              onClick={() => setMenuOpen(true)}
              className="cursor-pointer text-3xl font-semibold text-[#173f35]"
              aria-label="Open menu"
            >
              ☰
            </button>

          </div>

        </div>
      </nav>

      {/* Mobile Sidebar Overlay */}
      <div
        onClick={() => setMenuOpen(false)}
        className={`fixed inset-0 z-[60] bg-black/50 transition-opacity duration-300 md:hidden ${menuOpen
          ? "visible opacity-100"
          : "invisible opacity-0"
          }`}
      />

      {/* Mobile Sidebar */}
      <aside
        className={`fixed right-0 top-0 z-[70] flex h-full w-[80%] max-w-sm flex-col bg-[#fffdf7] shadow-2xl transition-transform duration-300 ease-in-out md:hidden ${menuOpen ? "translate-x-0" : "translate-x-full"
          }`}
      >

        {/* Sidebar Header */}
        <div className="flex items-center justify-between border-b border-[#e9e5d9] px-6 py-5">

          <a
            href="#"
            onClick={() => setMenuOpen(false)}
            className="text-2xl font-bold text-[#173f35]"
          >
            DineFlow<span className="text-[#d99a35]">.</span>
          </a>

          <button
            onClick={() => setMenuOpen(false)}
            className="cursor-pointer text-2xl text-[#173f35] transition hover:text-[#d99a35]"
            aria-label="Close menu"
          >
            ✕
          </button>

        </div>

        {/* Sidebar Links */}
        <div className="flex flex-1 flex-col gap-2 px-6 py-8">

          <p className="mb-4 text-xs font-bold uppercase tracking-[3px] text-[#d99a35]">
            Navigation
          </p>

          {navLinks.map((item, index) => (
            <a
              key={item.name}
              href={item.link}
              onClick={(e) => {
                e.preventDefault()
                setMenuOpen(false)
                onNavigate(item.link)
              }}
              className="flex items-center justify-between rounded-xl px-4 py-3 font-medium text-[#173f35] transition duration-300 hover:bg-[#173f35] hover:text-white"
            >
              {item.name}

              <span className="text-sm">→</span>
            </a>
          ))}

        </div>

        {/* Sidebar Footer */}
        <div className="border-t border-[#e9e5d9] px-6 py-6">

          <a
            href="#reservation"
            onClick={(e) => {
              e.preventDefault()
              setMenuOpen(false)
              onNavigate("#reservation")
            }}
            className="block cursor-pointer rounded-full bg-[#173f35] px-6 py-4 text-center font-semibold text-white shadow-md transition duration-300 hover:bg-[#245b4c]"
          >
            Book a Table
          </a>

          <p className="mt-5 text-center text-sm text-gray-500">
            Smart Dining. Seamless Experience.
          </p>

        </div>

      </aside>
    </>
  )
}

export default Navbar