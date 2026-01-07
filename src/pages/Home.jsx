import React from 'react'
import Navbar from '../components/Navbar.jsx'
import HeroSlider from '../components/HeroSlider.jsx'
import AboutSection from '../components/AboutSection.jsx'
import RoomsSection from '../components/RoomGallery.jsx'
import AmenitiesSection from '../components/Amenities.jsx'
import TestimonialsSection from '../components/TestimonialsSection.jsx'
import Footer from '../components/Footer.jsx'

export default function Home() {
  return (
    <>
        <Navbar />
        <HeroSlider />
        <AboutSection />
        <RoomsSection />
        <AmenitiesSection />
        <TestimonialsSection />
        <Footer />
    </>
  )
}
