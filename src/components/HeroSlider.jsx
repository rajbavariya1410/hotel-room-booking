import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade } from "swiper/modules";

import "swiper/css";
import "swiper/css/effect-fade";

const slides = [
  {
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945",
    title: "Welcome to Empire Grand Hotel",
    description: "Experience timeless luxury, world-class service, and unforgettable comfort.",
  },
  {
    image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb",
    title: "Luxury Rooms & Suites",
    description: "Elegant rooms designed with modern comfort and breathtaking views.",
  },
  {
    image: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461",
    title: "A Stay Beyond Expectations",
    description: "Where every detail is crafted for relaxation, privacy, and premium living.",
  },
];

export default function HeroSlider() {
  return (
    <section className="h-screen w-full relative overflow-hidden">

      {/* 🔹 Zoom Animation */}
      <style>
        {`
          @keyframes zoomEffect {
            from { transform: scale(1); }
            to { transform: scale(1.1); }
          }

          .zoom-bg {
            animation: zoomEffect 5s ease-in-out forwards;
          }
        `}
      </style>

      <Swiper
        modules={[Autoplay, EffectFade]}
        effect="fade"
        loop
        speed={1200}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        onSlideChange={(swiper) => {
          swiper.slides.forEach((slide) => {
            const bg = slide.querySelector(".zoom-bg");
            if (bg) {
              bg.style.animation = "none";
              bg.offsetHeight;
              bg.style.animation = "zoomEffect 5s ease-in-out forwards";
            }
          });
        }}
        className="h-full"
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <div className="relative h-screen w-full overflow-hidden">

              {/* Background */}
              <div
                className="absolute inset-0 bg-cover bg-center zoom-bg"
                style={{ backgroundImage: `url(${slide.image})` }}
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-black/55" />

              {/* Content */}
              <div className="relative z-10 h-full flex items-center justify-center text-white text-center px-6">
                <div className="max-w-3xl">
                  <h1 className="text-4xl md:text-6xl font-light tracking-wide mb-4">
                    {slide.title}
                  </h1>
                  <p className="text-lg md:text-xl text-gray-200">
                    {slide.description}
                  </p>
                </div>
              </div>

            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
