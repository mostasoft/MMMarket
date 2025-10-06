"use client";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaTwitter } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
        {/* Column 1: About */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">MTrip</h3>
          <p className="text-sm leading-relaxed">
            Discover your next adventure with MTrip. We bring you the best
            travel experiences, packages, and destinations from around the world.
          </p>
          {/* Social Icons */}
          <div className="flex space-x-4 mt-4">
            <a href="#" className="p-2 bg-gray-800 hover:bg-green-600 rounded-full transition">
              <FaFacebookF size={14} />
            </a>
            <a href="#" className="p-2 bg-gray-800 hover:bg-green-600 rounded-full transition">
              <FaTwitter size={14} />
            </a>
            <a href="#" className="p-2 bg-gray-800 hover:bg-green-600 rounded-full transition">
              <FaInstagram size={14} />
            </a>
            <a href="#" className="p-2 bg-gray-800 hover:bg-green-600 rounded-full transition">
              <FaLinkedinIn size={14} />
            </a>
          </div>
        </div>

        {/* Column 2: Quick Links */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-white transition">Home</a></li>
            <li><a href="#" className="hover:text-white transition">About Us</a></li>
            <li><a href="#" className="hover:text-white transition">Destinations</a></li>
            <li><a href="#" className="hover:text-white transition">Contact</a></li>
          </ul>
        </div>

        {/* Column 3: Support */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Support</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-white transition">FAQs</a></li>
            <li><a href="#" className="hover:text-white transition">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-white transition">Terms & Conditions</a></li>
            <li><a href="#" className="hover:text-white transition">Help Center</a></li>
          </ul>
        </div>

        {/* Column 4: Newsletter */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Newsletter</h3>
          <p className="text-sm mb-4">
            Subscribe to get updates on new travel destinations and offers.
          </p>
          <form className="flex flex-col sm:flex-row items-center">
            <input
              type="email"
              placeholder="Your email"
              className="w-full sm:flex-1 px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 mb-3 sm:mb-0 sm:mr-2 text-gray-900"
            />
            <button
              type="submit"
              className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-md font-medium transition"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800 py-4 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} MTrip. All rights reserved.
      </div>
    </footer>
  );
}
