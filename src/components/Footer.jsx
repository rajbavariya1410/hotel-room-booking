import React from "react";
import { Link } from "react-router-dom";
import { FaFacebookF, FaInstagram, FaTwitter, FaLinkedinIn } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-black text-white pt-16 pb-8 relative">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">

        {/* Logo & Description */}
        <div>
          <h2 className="text-2xl font-bold tracking-wide uppercase text-yellow-400 mb-4">
            Empire
          </h2>
          <p className="text-gray-400">
            Experience unmatched luxury and comfort at Empire Grand Hotel. Your perfect getaway awaits.
          </p>

          {/* Social Icons */}
          <div className="flex gap-4 mt-6">
            <a href="#" className="hover:text-yellow-400 transition"><FaFacebookF /></a>
            <a href="#" className="hover:text-yellow-400 transition"><FaInstagram /></a>
            <a href="#" className="hover:text-yellow-400 transition"><FaTwitter /></a>
            <a href="#" className="hover:text-yellow-400 transition"><FaLinkedinIn /></a>
          </div>
        </div>

        {/* Navigation Links */}
        <div>
          <h3 className="text-xl font-semibold text-gray-100 mb-4">Navigation</h3>
          <ul className="flex flex-col gap-2 text-gray-400">
            <li><Link to="/" className="hover:text-yellow-400 transition">Home</Link></li>
            <li><Link to="/rooms" className="hover:text-yellow-400 transition">Rooms</Link></li>
            <li><Link to="/about" className="hover:text-yellow-400 transition">About</Link></li>
            <li><Link to="/contact" className="hover:text-yellow-400 transition">Contact</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-xl font-semibold text-gray-100 mb-4">Contact Us</h3>
          <p className="text-gray-400">123 Empire Avenue, Grand City, Country</p>
          <p className="text-gray-400 mt-2">Phone: +123 456 7890</p>
          <p className="text-gray-400 mt-2">Email: info@empirehotel.com</p>
        </div>

        {/* Newsletter / Booking CTA */}
        <div>
          <h3 className="text-xl font-semibold text-gray-100 mb-4">Stay Updated</h3>
          <p className="text-gray-400 mb-4">
            Subscribe for latest offers, rooms, and events.
          </p>
          <form className="flex flex-col gap-3">
            <input
              type="email"
              placeholder="Your Email"
              className="px-4 py-2 rounded bg-gray-800 text-white placeholder-gray-400 focus:outline-none"
              required
            />
            <button className="px-4 py-2 rounded bg-yellow-400 text-black font-semibold hover:scale-105 transition">
              Subscribe
            </button>
          </form>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="mt-12 border-t border-gray-800 pt-6 text-center text-gray-500 text-sm">
        &copy; {new Date().getFullYear()} Empire Grand Hotel. All rights reserved.
      </div>
    </footer>
  );
}
