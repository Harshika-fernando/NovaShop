import React from "react";
import {
  Mail,
  Phone,
  MapPin,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
} from "react-feather";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-100">
      {/* Newsletter Section */}
      <div className="bg-gradient-to-r from-black to-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h3 className="text-2xl font-bold mb-2">
            Subscribe to Our Newsletter
          </h3>
          <p className="mb-6 text-gray-300">
            Get exclusive offers and updates delivered to your inbox
          </p>
          <div className="flex gap-2 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg text-black focus:outline-none"
            />
            <button className="px-6 py-3 bg-white text-black font-semibold rounded-lg hover:bg-gray-200 transition">
              Subscribe
            </button>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* About */}
          <div>
            <h4 className="text-lg font-bold mb-4 text-white">NovaStore</h4>
            <p className="text-gray-400 text-sm mb-4">
              Your destination for premium products and exceptional shopping
              experience.
            </p>
            <div className="flex gap-4">
              <Facebook
                size={18}
                className="hover:text-gray-400 cursor-pointer transition"
              />
              <Twitter
                size={18}
                className="hover:text-gray-400 cursor-pointer transition"
              />
              <Instagram
                size={18}
                className="hover:text-gray-400 cursor-pointer transition"
              />
              <Linkedin
                size={18}
                className="hover:text-gray-400 cursor-pointer transition"
              />
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-4 text-white">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="/"
                  className="text-gray-400 hover:text-gray-300 transition"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="/shop"
                  className="text-gray-400 hover:text-gray-300 transition"
                >
                  Shop
                </a>
              </li>
              <li>
                <a
                  href="/about"
                  className="text-gray-400 hover:text-gray-300 transition"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="/contact"
                  className="text-gray-400 hover:text-gray-300 transition"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-lg font-bold mb-4 text-white">Support</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="#"
                  className="text-gray-400 hover:text-gray-300 transition"
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-400 hover:text-gray-300 transition"
                >
                  Terms of Use
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-400 hover:text-gray-300 transition"
                >
                  FAQ
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-400 hover:text-gray-300 transition"
                >
                  Shipping Info
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-bold mb-4 text-white">Contact Us</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex gap-2 items-start">
                <Phone size={16} className="mt-0.5 text-gray-300" />
                <span className="text-gray-400">+1 (555) 123-4567</span>
              </li>
              <li className="flex gap-2 items-start">
                <Mail size={16} className="mt-0.5 text-gray-300" />
                <span className="text-gray-400">support@novastore.com</span>
              </li>
              <li className="flex gap-2 items-start">
                <MapPin size={16} className="mt-0.5 text-gray-300" />
                <span className="text-gray-400">
                  123 Commerce St, Digital City
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
            <p>&copy; 2026 NovaStore. All rights reserved.</p>
            <div className="flex gap-4 mt-4 md:mt-0">
              <img
                src="https://via.placeholder.com/30x20?text=Visa"
                alt="Visa"
                className="h-5"
              />
              <img
                src="https://via.placeholder.com/30x20?text=MC"
                alt="Mastercard"
                className="h-5"
              />
              <img
                src="https://via.placeholder.com/30x20?text=Paypal"
                alt="PayPal"
                className="h-5"
              />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
