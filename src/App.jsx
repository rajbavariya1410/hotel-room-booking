import { useState } from 'react'
import './App.css'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from './pages/Home.jsx';
import RoomsPage from './pages/Rooms.jsx';
import BookingPage from './pages/Booking.jsx';
import RoomDetailsPage from './pages/RoomDetails.jsx';
import About from './pages/About.jsx';
import Contact from './pages/Contact.jsx';

function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/rooms" element={<RoomsPage />} />
          <Route path="/booking" element={<BookingPage />} />
          <Route path="/rooms/:id" element={<RoomDetailsPage />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
