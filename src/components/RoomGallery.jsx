import React from "react";
import { Link } from "react-router-dom";

// Sample room data
const rooms = [
  {
    name: "Deluxe Suite",
    description: "Spacious suite with king-size bed, city view, and premium amenities.",
    image: "https://www.oyorooms.com/travel-guide/wp-content/uploads/2020/03/Luxury-Rooms-Metropolitan-Jaipur-2-2-scaled.jpg",
    price: "$299/night",
  },
  {
    name: "Executive Room",
    description: "Elegant room with modern furniture and all essential comforts.",
    image: "https://www.dellaresorts.com/new-images/luxury-room01.jpg",
    price: "$199/night",
  },
  {
    name: "Presidential Suite",
    description: "Luxury suite with private balcony, spacious living area, and premium services.",
    image: "https://cdn.shopify.com/s/files/1/1482/2692/files/stylish-luxury-bedroom.jpg?v=1690474157",
    price: "$499/night",
  },
];

export default function RoomsSection() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Featured Rooms
          </h2>
          <p className="text-gray-600 text-lg md:text-xl max-w-2xl mx-auto">
            Explore our luxurious rooms, designed to provide comfort and elegance for every guest.
          </p>
        </div>

        {/* Rooms Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {rooms.map((room, index) => (
            <div
              key={index}
              className="relative group rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition"
            >
              {/* Room Image */}
              <img
                src={room.image}
                alt={room.name}
                className="w-full h-80 object-cover transform group-hover:scale-105 transition duration-500"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition duration-500 flex flex-col justify-center items-center text-center px-6">
                <h3 className="text-2xl font-semibold text-white mb-2">
                  {room.name}
                </h3>
                <p className="text-white/90 mb-4">{room.description}</p>
                <p className="text-yellow-400 font-semibold mb-4">{room.price}</p>
                <Link
                  to="/rooms"
                  className="px-6 py-2 rounded-full bg-gradient-to-r from-yellow-400 to-yellow-500 text-black font-medium hover:scale-105 transition"
                >
                  Book Now
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
