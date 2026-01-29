import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X, ShoppingBag, Heart, User, Search } from "react-feather";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-gradient-to-br from-black to-gray-800 rounded-lg flex items-center justify-center border border-gray-600">
              <span className="text-white font-bold text-lg">N</span>
            </div>
            <span className="font-bold text-xl text-gray-900 group-hover:text-gray-700 transition">
              NovaStore
            </span>
          </Link>

          {/* Navigation Menu - Desktop */}
          <nav className="hidden md:flex gap-8">
            <Link
              to="/"
              className="text-gray-700 hover:text-black font-medium transition"
            >
              Home
            </Link>
            <Link
              to="/shop"
              className="text-gray-700 hover:text-black font-medium transition"
            >
              Shop
            </Link>
            <Link
              to="/categories"
              className="text-gray-700 hover:text-black font-medium transition"
            >
              Categories
            </Link>
            <Link
              to="/about"
              className="text-gray-700 hover:text-black font-medium transition"
            >
              About
            </Link>
            <Link
              to="/contact"
              className="text-gray-700 hover:text-black font-medium transition"
            >
              Contact
            </Link>
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-4">
            <button className="hidden md:block btn-icon">
              <Search size={20} />
            </button>
            <Link to="/wishlist" className="btn-icon relative">
              <Heart size={20} />
              <span className="absolute top-0 right-0 w-5 h-5 bg-black text-white text-xs rounded-full flex items-center justify-center">
                0
              </span>
            </Link>
            <Link to="/cart" className="btn-icon relative">
              <ShoppingBag size={20} />
              <span className="absolute top-0 right-0 w-5 h-5 bg-black text-white text-xs rounded-full flex items-center justify-center">
                0
              </span>
            </Link>
            <Link to="/account" className="btn-icon">
              <User size={20} />
            </Link>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden btn-icon"
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <nav className="md:hidden pb-4 space-y-2">
            <Link
              to="/"
              className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg"
            >
              Home
            </Link>
            <Link
              to="/shop"
              className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg"
            >
              Shop
            </Link>
            <Link
              to="/categories"
              className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg"
            >
              Categories
            </Link>
            <Link
              to="/about"
              className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg"
            >
              About
            </Link>
            <Link
              to="/contact"
              className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg"
            >
              Contact
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
}
