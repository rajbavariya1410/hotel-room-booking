import React from "react";
import { FaSwimmer, FaSpa, FaUtensils, FaDumbbell, FaConciergeBell, FaCocktail } from "react-icons/fa";

const amenities = [
  {
    icon: <FaSwimmer className="text-yellow-400 w-12 h-12" />,
    title: "Infinity Pool",
    description: "Relax in our rooftop infinity pool with breathtaking city views.",
  },
  {
    icon: <FaSpa className="text-yellow-400 w-12 h-12" />,
    title: "Spa & Wellness",
    description: "Rejuvenate with our premium spa treatments and wellness programs.",
  },
  {
    icon: <FaUtensils className="text-yellow-400 w-12 h-12" />,
    title: "Fine Dining",
    description: "Exquisite cuisines prepared by world-class chefs in elegant restaurants.",
  },
  {
    icon: <FaDumbbell className="text-yellow-400 w-12 h-12" />,
    title: "Fitness Center",
    description: "Stay fit in our fully-equipped gym with modern workout machines.",
  },
  {
    icon: <FaConciergeBell className="text-yellow-400 w-12 h-12" />,
    title: "24/7 Concierge",
    description: "Personalized service to meet all your needs, anytime, anywhere.",
  },
  {
    icon: <FaCocktail className="text-yellow-400 w-12 h-12" />,
    title: "Bar & Lounge",
    description: "Enjoy signature cocktails and a relaxed atmosphere in our lounge.",
  },
];

export default function AmenitiesSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 text-center">

        {/* Section Heading */}
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our Amenities
          </h2>
          <p className="text-gray-600 text-lg md:text-xl max-w-2xl mx-auto">
            Experience world-class amenities designed to make your stay truly unforgettable.
          </p>
        </div>

        {/* Amenities Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
          {amenities.map((amenity, index) => (
            <div
              key={index}
              className="flex flex-col items-center text-center p-8 bg-gray-50 rounded-xl shadow-lg hover:shadow-2xl transition duration-500 group"
            >
              <div className="mb-4">{amenity.icon}</div>
              <h3 className="text-2xl font-semibold mb-2 text-gray-900 group-hover:text-yellow-400 transition">
                {amenity.title}
              </h3>
              <p className="text-gray-600">{amenity.description}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
