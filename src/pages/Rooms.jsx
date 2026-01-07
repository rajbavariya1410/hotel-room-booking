import React, { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const allRooms = [
    {
        id: 1,
        name: "Deluxe Suite",
        type: "Suite",
        description: "Spacious suite with king-size bed, city view, and premium amenities.",
        image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80",
        price: "$299/night",
    },
    {
        id: 2,
        name: "Executive Room",
        type: "Executive",
        description: "Elegant room with modern furniture and all essential comforts.",
        image: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=80",
        price: "$199/night",
    },
    {
        id: 3,
        name: "Presidential Suite",
        type: "Suite",
        description: "Luxury suite with private balcony, spacious living area, and premium services.",
        image: "https://www.oyorooms.com/travel-guide/wp-content/uploads/2020/03/Luxury-Rooms-Metropolitan-Jaipur-2-2-scaled.jpg",
        price: "$499/night",
    },
    {
        id: 4,
        name: "Standard Room",
        type: "Standard",
        description: "Comfortable room with modern amenities and cozy interior.",
        image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=1200&q=80",
        price: "$149/night",
    },
    {
        id: 5,
        name: "Royal Suite",
        type: "Suite",
        description: "Expansive suite with luxury furnishings and panoramic views.",
        image: "https://images.unsplash.com/photo-1600573472592-401b489a3cdc?auto=format&fit=crop&w=1200&q=80",
        price: "$599/night",
    },
];


export default function RoomsPage() {
    const [filter, setFilter] = useState("All");

    const filteredRooms =
        filter === "All" ? allRooms : allRooms.filter((room) => room.type === filter);

    const roomTypes = ["All", "Standard", "Executive", "Suite"];

    return (
        <>
            <Navbar />
            <div className="py-20 bg-gray-50 min-h-screen">
                <div className="max-w-7xl mx-auto px-6">

                    {/* Page Heading */}
                    <div className="text-center mb-16">
                        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                            Our Rooms
                        </h1>
                        <p className="text-gray-600 text-lg md:text-xl max-w-2xl mx-auto">
                            Choose the perfect room for your stay and enjoy luxury, comfort, and elegance.
                        </p>
                    </div>

                    {/* Room Filter */}
                    <div className="flex justify-center mb-10 flex-wrap gap-4">
                        {roomTypes.map((type) => (
                            <button
                                key={type}
                                onClick={() => setFilter(type)}
                                className={`px-6 py-2 rounded-full font-semibold transition ${filter === type
                                    ? "bg-yellow-400 text-black"
                                    : "bg-gray-200 text-gray-700 hover:bg-yellow-400 hover:text-black"
                                    }`}
                            >
                                {type}
                            </button>
                        ))}
                    </div>

                    {/* Rooms Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                        {filteredRooms.map((room) => (
                            <div
                                key={room.id}
                                className="relative group overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition"
                            >
                                <img
                                    src={room.image}
                                    alt={room.name}
                                    className="w-full h-80 object-cover transform group-hover:scale-105 transition duration-500"
                                />
                                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition duration-500 flex flex-col justify-center items-center text-center px-6">
                                    <h3 className="text-2xl font-semibold text-white mb-2">{room.name}</h3>
                                    <p className="text-white/90 mb-2">{room.description}</p>
                                    <p className="text-yellow-400 font-semibold mb-4">{room.price}</p>
                                    <Link
                                        to={`/rooms/${room.id}`}
                                        className="px-6 py-2 rounded-full bg-gradient-to-r from-yellow-400 to-yellow-500 text-black font-medium hover:scale-105 transition"
                                    >
                                        View Details
                                    </Link>

                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
            <Footer />
        </>
    );
}
