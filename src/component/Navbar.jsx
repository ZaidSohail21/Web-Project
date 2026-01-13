import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="w-full sticky top-0 z-50">

      {/* Sticky Container */}
      <div className="flex flex-col w-full">

        {/* Top Promo Bar */}
        <div className="bg-gray-900 text-white py-2 flex justify-center items-center gap-4 px-4">
          <div className="px-3 py-1 rounded-full bg-red-600 font-semibold">
            Kickstart 2026
          </div>
          <span className="text-sm md:text-base">
            Save 70% on all plans!
          </span>
        </div>

        {/* Main Navbar */}
        <nav className="bg-black border-b border-gray-800 py-2">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex items-center justify-between h-16">

              {/* Logo */}
              <div className="flex items-center gap-2">
                <div className="h-10 w-10 flex items-center justify-center rounded-lg bg-red-600 text-white font-bold">
                  E
                </div>
                <span className="text-white text-xl font-bold">Entrepedia</span>
              </div>

              {/* Desktop Menu */}
              <div className="hidden md:flex items-center gap-8">
                <a href="/" className="text-white hover:text-red-600 transition font-medium">Home</a>
                <a href="/about" className="text-white hover:text-red-600 transition font-medium">About</a>
                <a href="/blog" className="text-white hover:text-red-600 transition font-medium">Blog</a>
                <a href="/contact" className="text-white hover:text-red-600 transition font-medium">Contact Us</a>
              </div>

              {/* Desktop Button */}
              <div className="hidden md:flex">
                <button className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-full font-semibold transition">
                  Sign In
                </button>
              </div>

              {/* Mobile Menu Button */}
              <div className="md:hidden">
                <button
                  onClick={() => setIsOpen(!isOpen)}
                  className="text-white focus:outline-none p-2 rounded-md hover:bg-gray-800 transition"
                >
                  ☰
                </button>
              </div>
            </div>
          </div>

          {/* Mobile Menu */}
          {isOpen && (
            <div className="md:hidden bg-black border-t border-gray-800">
              <div className="flex flex-col gap-4 px-4 py-4">
                <a href="/" className="text-white hover:text-red-600 font-medium transition">Home</a>
                <a href="/about" className="text-white hover:text-red-600 font-medium transition">About</a>
                <a href="/blog" className="text-white hover:text-red-600 font-medium transition">Blog</a>
                <a href="/contact" className="text-white hover:text-red-600 font-medium transition">Contact Us</a>

                <button className="mt-2 bg-red-600 hover:bg-red-700 text-white py-2 rounded-full font-semibold transition">
                  Sign In
                </button>
              </div>
            </div>
          )}
        </nav>

      </div>
    </div>
  );
}
