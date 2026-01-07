import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function About() {
  return (
    <>
      <Navbar />

      {/* Hero Banner */}
      <section className="relative h-[70vh]">
        <img
          src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1600&q=80"
          alt="About Empire Grand Hotel"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60"></div>

        <div className="relative z-10 h-full flex items-center justify-center text-center px-6">
          <div>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
              About Empire Grand Hotel
            </h1>
            <p className="text-white/90 text-lg max-w-2xl mx-auto">
              Redefining luxury, comfort, and hospitality for unforgettable stays.
            </p>
          </div>
        </div>
      </section>

      {/* About Content */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">

          {/* Text */}
          <div>
            <h4 className="text-yellow-500 font-semibold tracking-widest uppercase mb-3">
              Our Story
            </h4>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              A Legacy of Luxury & Excellence
            </h2>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Empire Grand Hotel was founded with a vision to deliver
              unparalleled hospitality experiences. Every detail of our hotel
              reflects elegance, comfort, and sophistication.
            </p>
            <p className="text-gray-600 mb-8 leading-relaxed">
              From beautifully designed rooms to world-class dining and
              personalized services, we ensure every guest enjoys a truly
              luxurious stay.
            </p>

            <div className="grid grid-cols-3 gap-6 text-center">
              <div>
                <h3 className="text-3xl font-bold text-gray-900">10+</h3>
                <p className="text-gray-500 text-sm">Luxury Rooms</p>
              </div>
              <div>
                <h3 className="text-3xl font-bold text-gray-900">5★</h3>
                <p className="text-gray-500 text-sm">Guest Rating</p>
              </div>
              <div>
                <h3 className="text-3xl font-bold text-gray-900">24/7</h3>
                <p className="text-gray-500 text-sm">Service</p>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1528909514045-2fa4ac7a08ba?auto=format&fit=crop&w=1200&q=80"
              alt="Hotel Interior"
              className="rounded-2xl shadow-xl"
            />
            <div className="absolute -bottom-8 -left-8 bg-white p-6 rounded-xl shadow-lg hidden md:block">
              <h4 className="text-xl font-semibold">Since 2015</h4>
              <p className="text-gray-500 text-sm">
                Serving thousands of happy guests
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-12">
            Our Core Values
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <div className="p-8 bg-white rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-3">Luxury Living</h3>
              <p className="text-gray-600">
                Elegant interiors, premium amenities, and refined experiences.
              </p>
            </div>

            <div className="p-8 bg-white rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-3">Exceptional Service</h3>
              <p className="text-gray-600">
                Personalized care to make every stay memorable.
              </p>
            </div>

            <div className="p-8 bg-white rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-3">Guest Satisfaction</h3>
              <p className="text-gray-600">
                Your comfort and happiness are our top priorities.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
