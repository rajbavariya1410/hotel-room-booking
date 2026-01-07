import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function Contact() {
  return (
    <>
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url(https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1600&q=80)",
          }}
        />
        <div className="absolute inset-0 bg-black/60" />

        <div className="relative z-10 text-center text-white px-6">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Contact Us</h1>
          <p className="text-lg text-white/90 max-w-2xl mx-auto">
            We’re here to assist you. Reach out to us for bookings, inquiries, or special requests.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-14">

          {/* Contact Info */}
          <div>
            <h4 className="text-yellow-500 uppercase tracking-widest font-semibold mb-3">
              Get In Touch
            </h4>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Empire Grand Hotel
            </h2>
            <p className="text-gray-600 mb-8">
              Experience luxury and comfort at its finest. Contact our team for personalized assistance.
            </p>

            <div className="space-y-6 text-gray-700">
              <div>
                <h5 className="font-semibold text-lg">📍 Address</h5>
                <p>Empire Grand Hotel, Marine Drive, Mumbai, India</p>
              </div>

              <div>
                <h5 className="font-semibold text-lg">📞 Phone</h5>
                <p>+91 98765 43210</p>
              </div>

              <div>
                <h5 className="font-semibold text-lg">📧 Email</h5>
                <p>contact@empiregrandhotel.com</p>
              </div>

              <div>
                <h5 className="font-semibold text-lg">⏰ Working Hours</h5>
                <p>24/7 – Always available for you</p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h3 className="text-2xl font-semibold mb-6">Send Us a Message</h3>

            <form className="space-y-6">
              <div>
                <label className="block text-sm font-medium mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  placeholder="Enter your name"
                  className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400"
                    required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  Phone Number
                </label>
                <input
                  type="tel"
                  placeholder="Enter your phone number"
                  className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400"
                    required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  Message
                </label>
                <textarea
                  rows="4"
                  placeholder="Write your message"
                  className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400"
                    required
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-full bg-gradient-to-r from-yellow-400 to-yellow-500 text-black font-semibold hover:scale-105 transition"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="h-[400px] w-full">
        <iframe
          title="Hotel Location"
          src="https://www.google.com/maps?q=Mumbai%20Marine%20Drive&output=embed"
          className="w-full h-full border-0"
          loading="lazy"
        ></iframe>
      </section>

      <Footer />
    </>
  );
}
