import React from "react";

export default function AboutSection() {
  return (
    <section className="relative py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Why Choose Empire Grand Hotel
          </h2>
          <p className="text-gray-600 text-lg md:text-xl max-w-2xl mx-auto">
            Discover unparalleled luxury, exquisite design, and world-class amenities for an unforgettable stay.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

          {/* Feature 1: Luxury Rooms */}
          <div className="relative group overflow-hidden rounded-xl shadow-xl">
            <img
              src="https://saradesigns.in/wp-content/uploads/2025/04/BLOG.png"
              alt="Luxury Rooms"
              className="w-full h-80 object-cover transform group-hover:scale-105 transition duration-500"
            />
            <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-center text-white p-6 opacity-0 group-hover:opacity-100 transition duration-500">
              <h3 className="text-2xl font-semibold mb-2">Luxury Rooms</h3>
              <p className="text-sm md:text-base">
                Elegant rooms with modern amenities, offering ultimate comfort and breathtaking views.
              </p>
            </div>
          </div>

          {/* Feature 2: Fine Dining */}
          <div className="relative group overflow-hidden rounded-xl shadow-xl">
            <img
              src="https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&w=800&q=80"
              alt="Fine Dining"
              className="w-full h-80 object-cover transform group-hover:scale-105 transition duration-500"
            />
            <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-center text-white p-6 opacity-0 group-hover:opacity-100 transition duration-500">
              <h3 className="text-2xl font-semibold mb-2">Fine Dining</h3>
              <p className="text-sm md:text-base">
                Enjoy exquisite cuisines prepared by world-class chefs in a luxurious setting.
              </p>
            </div>
          </div>

          {/* Feature 3: Spa & Wellness */}
          <div className="relative group overflow-hidden rounded-xl shadow-xl">
            <img
              src="https://wghhotels.in/images/spa-image.webp"
              alt="Spa & Wellness"
              className="w-full h-80 object-cover transform group-hover:scale-105 transition duration-500"
            />
            <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-center text-white p-6 opacity-0 group-hover:opacity-100 transition duration-500">
              <h3 className="text-2xl font-semibold mb-2">Spa & Wellness</h3>
              <p className="text-sm md:text-base">
                Relax, rejuvenate, and indulge in our spa and wellness facilities designed for your wellbeing.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
