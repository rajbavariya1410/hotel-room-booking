import { useParams, Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { allRooms } from "../data/rooms";

export default function RoomDetailsPage() {
  const { id } = useParams();
  const room = allRooms.find((r) => r.id === Number(id));

  if (!room) {
    return (
      <div className="min-h-screen flex items-center justify-center text-xl">
        Room not found
      </div>
    );
  }

  return (
    <>
      <Navbar />

      <section className="pt-32 pb-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12">

          {/* Image */}
          <div className="overflow-hidden rounded-2xl shadow-lg">
            <img
              src={room.image}
              alt={room.name}
              className="w-full h-[450px] object-cover hover:scale-105 transition duration-500"
            />
          </div>

          {/* Details */}
          <div>
            <span className="inline-block mb-4 px-4 py-1 rounded-full bg-black text-yellow-400 text-sm">
              {room.type}
            </span>

            <h1 className="text-4xl font-bold mb-4">{room.name}</h1>

            <p className="text-gray-600 mb-6 leading-relaxed">
              {room.description}
            </p>

            <p className="text-3xl font-semibold text-yellow-500 mb-6">
              {room.price}
            </p>

            {/* Features */}
            <ul className="grid grid-cols-2 gap-4 text-gray-700 mb-8">
              <li>✔ King Size Bed</li>
              <li>✔ Free Wi-Fi</li>
              <li>✔ Air Conditioning</li>
              <li>✔ Room Service</li>
              <li>✔ Smart TV</li>
              <li>✔ Luxury Bathroom</li>
            </ul>

            {/* CTA */}
            <Link
              to={`/booking?room=${encodeURIComponent(room.name)}`}
              className="inline-block px-10 py-4 rounded-full bg-gradient-to-r from-yellow-400 to-yellow-500 text-black font-semibold hover:scale-105 transition"
            >
              Book This Room
            </Link>
          </div>

        </div>
      </section>

      <Footer />
    </>
  );
}
