import React, { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function BookingPage() {
  const [bookingType, setBookingType] = useState("daily");
  const [success, setSuccess] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    roomType: "Standard",
    checkIn: "",
    checkOut: "",
    checkInTime: "12:00",
    checkOutTime: "12:00",
    guests: 1,
  });

  const roomTypes = [
    "Standard",
    "Executive",
    "Suite",
    "Deluxe Suite",
    "Presidential Suite",
  ];

  const timeOptions = Array.from({ length: 24 }, (_, i) =>
    `${String(i).padStart(2, "0")}:00`
  );

  const today = new Date().toISOString().split("T")[0];

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Booking Data:", { bookingType, ...formData });
    setSuccess(true);
  };

  return (
    <>
      <Navbar />

      <section className="py-20 bg-gray-50 min-h-screen">
        <div className="max-w-3xl mx-auto px-6">

          {/* Heading */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Book Your Stay
            </h1>
            <p className="text-gray-600">
              Luxury rooms with flexible daily & hourly booking options.
            </p>
          </div>

          {/* SUCCESS MESSAGE */}
          {success ? (
            <div className="bg-white rounded-2xl shadow-xl p-10 text-center animate-fadeIn">
              <div className="text-green-500 text-6xl mb-4">✓</div>

              <h2 className="text-3xl font-bold mb-4">
                Booking Successful!
              </h2>

              <p className="text-gray-600 mb-6">
                Thank you <span className="font-semibold">{formData.name}</span>.
                <br />
                Your booking request has been received.
                <br />
                Our team will contact you shortly.
              </p>

              {/* Booking Summary */}
              <div className="bg-gray-50 rounded-xl p-6 text-left mb-6">
                <p><strong>Room:</strong> {formData.roomType}</p>
                <p><strong>Guests:</strong> {formData.guests}</p>
                <p><strong>Check-in Date:</strong> {formData.checkIn}</p>

                {bookingType === "daily" ? (
                  <p><strong>Check-out Date:</strong> {formData.checkOut}</p>
                ) : (
                  <p>
                    <strong>Time:</strong>{" "}
                    {formData.checkInTime} – {formData.checkOutTime}
                  </p>
                )}
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  to="/"
                  className="px-6 py-3 rounded-full border border-gray-300 hover:bg-gray-100 transition"
                >
                  Go Home
                </Link>

                <button
                  onClick={() => setSuccess(false)}
                  className="px-6 py-3 rounded-full bg-gradient-to-r from-yellow-400 to-yellow-500 font-semibold hover:scale-105 transition"
                >
                  Book Another Room
                </button>
              </div>
            </div>
          ) : (
            /* BOOKING FORM */
            <form
              onSubmit={handleSubmit}
              className="bg-white shadow-lg rounded-2xl p-8 space-y-6"
            >
              {/* Booking Type */}
              <div>
                <label className="block mb-2 font-medium">Booking Type</label>
                <select
                  value={bookingType}
                  onChange={(e) => setBookingType(e.target.value)}
                  className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-yellow-400"
                >
                  <option value="daily">Full Day Stay</option>
                  <option value="hourly">Hourly Booking</option>
                </select>
              </div>

              {/* Name & Email */}
              <div className="grid md:grid-cols-2 gap-4">
                <input
                  name="name"
                  placeholder="Full Name"
                  onChange={handleChange}
                  required
                  className="input"
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  onChange={handleChange}
                  required
                  className="input"
                />
              </div>

              {/* Phone & Guests */}
              <div className="grid md:grid-cols-2 gap-4">
                <input
                  name="phone"
                  placeholder="Phone Number"
                  onChange={handleChange}
                  required
                  className="input"
                />
                <input
                  type="number"
                  name="guests"
                  min="1"
                  max="10"
                  onChange={handleChange}
                  required
                  className="input"
                />
              </div>

              {/* Room Type */}
              <select
                name="roomType"
                onChange={handleChange}
                className="input"
              >
                {roomTypes.map((room) => (
                  <option key={room}>{room}</option>
                ))}
              </select>

              {/* Dates */}
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="label">Check-in Date</label>
                  <input
                    type="date"
                    name="checkIn"
                    min={today}
                    onChange={handleChange}
                    required
                    className="input"
                  />
                </div>

                <div>
                  <label className="label">Check-out Date</label>
                  <input
                    type="date"
                    name="checkOut"
                    min={formData.checkIn || today}
                    onChange={handleChange}
                    disabled={bookingType === "hourly"}
                    required={bookingType === "daily"}
                    className="input disabled:bg-gray-100"
                  />
                </div>
              </div>

              {/* Time (Hourly Only) */}
              {bookingType === "hourly" && (
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="label">Check-in Time</label>
                    <select
                      name="checkInTime"
                      onChange={handleChange}
                      className="input"
                    >
                      {timeOptions.map((t) => (
                        <option key={t}>{t}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="label">Check-out Time</label>
                    <select
                      name="checkOutTime"
                      onChange={handleChange}
                      className="input"
                    >
                      {timeOptions.map((t) => (
                        <option key={t}>{t}</option>
                      ))}
                    </select>
                  </div>
                </div>
              )}

              {/* Submit */}
              <button
                type="submit"
                className="w-full py-4 rounded-full bg-gradient-to-r from-yellow-400 to-yellow-500 font-semibold hover:scale-105 transition"
              >
                Confirm Booking
              </button>
            </form>
          )}
        </div>
      </section>

      <Footer />
    </>
  );
}
