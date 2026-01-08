import React from "react";
import { FaQuoteLeft } from "react-icons/fa";

const testimonials = [
  {
    name: "Sophia Williams",
    designation: "Guest",
    feedback:
      "An unforgettable stay! The rooms were luxurious, the staff attentive, and the spa was heavenly.",
    avatar: "https://randomuser.me/api/portraits/women/68.jpg",
  },
  {
    name: "James Anderson",
    designation: "Guest",
    feedback:
      "Empire Grand Hotel exceeded all my expectations. Dining, amenities, and service were top-notch!",
    avatar: "https://randomuser.me/api/portraits/men/75.jpg",
  },
  {
    name: "Emily Johnson",
    designation: "Guest",
    feedback:
      "Absolutely loved the infinity pool and the room view. Perfect for a luxury getaway.",
    avatar: "https://randomuser.me/api/portraits/women/65.jpg",
  },
];

export default function TestimonialsSection() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            What Our Guests Say
          </h2>
          <p className="text-gray-600 text-lg md:text-xl max-w-2xl mx-auto">
            Experience the luxury and comfort through the words of our happy guests.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {testimonials.map((item, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition duration-500 relative"
            >
              <FaQuoteLeft className="text-yellow-400 text-3xl mb-4" />
              <p className="text-gray-700 mb-6">{item.feedback}</p>
              <div className="flex items-center gap-4">
                <img
                  src={item.avatar}
                  alt={item.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <h4 className="text-gray-900 font-semibold">{item.name}</h4>
                  <p className="text-gray-500 text-sm">{item.designation}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Booking */}
        <div className="mt-20 text-center">
          <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Ready to Experience Luxury?
          </h3>
          <p className="text-gray-600 mb-8 max-w-xl mx-auto">
            Book your stay at Empire Grand Hotel and indulge in the ultimate luxury experience.
          </p>
          <a
            href="/booking"
            className="inline-block px-8 py-4 rounded-full bg-gradient-to-r from-yellow-400 to-yellow-500 text-black font-semibold hover:scale-105 transition"
          >
            Book Now
          </a>
        </div>

      </div>
    </section>
  );
}

