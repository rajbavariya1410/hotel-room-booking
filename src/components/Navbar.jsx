import { Link, NavLink } from "react-router-dom";
import { useState, useEffect } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const navItems = ["Home", "Rooms", "About", "Contact"];

  // Disable background scroll when menu is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "auto";
  }, [open]);

  return (
    <header className="fixed top-0 left-0 w-full z-50">
      
      {/* Main Navbar */}
      <div className="bg-black/50 backdrop-blur-xl border-b border-white/10">
        <nav className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between text-white">

          {/* Brand */}
          <Link
            to="/"
            className="text-2xl font-semibold tracking-[0.3em] uppercase"
          >
            Empire
          </Link>

          {/* Desktop Menu */}
          <ul className="hidden md:flex gap-12 text-sm tracking-widest uppercase">
            {navItems.map((item) => (
              <li key={item}>
                <NavLink
                  to={item === "Home" ? "/" : `/${item.toLowerCase()}`}
                  className={({ isActive }) =>
                    `relative pb-2 transition
                    ${isActive ? "text-yellow-400" : "text-white/80 hover:text-white"}`
                  }
                >
                  {item}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* Desktop CTA */}
          <Link
            to="/booking"
            className="hidden md:inline-flex px-6 py-2 rounded-full
                       bg-gradient-to-r from-yellow-400 to-yellow-500
                       text-black text-sm font-medium
                       hover:scale-105 transition"
          >
            Book Now
          </Link>

          {/* Mobile Toggle Button */}
          <button
            onClick={() => setOpen(true)}
            className="md:hidden text-2xl focus:outline-none"
          >
            ☰
          </button>
        </nav>
      </div>

      {/* Mobile Menu Overlay */}
      <div
        className={`md:hidden fixed inset-0 z-50 bg-black/80 backdrop-blur-2xl
        transition-transform duration-500
        ${open ? "translate-y-0" : "-translate-y-full"}`}
      >
        {/* Close Button */}
        <button
          onClick={() => setOpen(false)}
          className="absolute top-6 right-6 text-white text-3xl"
        >
          ✕
        </button>

        {/* Mobile Links */}
        <ul className="h-full flex flex-col items-center justify-center gap-10 text-white text-lg tracking-widest uppercase">
          {navItems.map((item) => (
            <li key={item}>
              <NavLink
                onClick={() => setOpen(false)}
                to={item === "Home" ? "/" : `/${item.toLowerCase()}`}
                className={({ isActive }) =>
                  isActive ? "text-yellow-400" : "hover:text-yellow-400"
                }
              >
                {item}
              </NavLink>
            </li>
          ))}

          {/* Mobile CTA */}
          <Link
            onClick={() => setOpen(false)}
            to="/rooms"
            className="mt-6 px-8 py-3 rounded-full
                       bg-gradient-to-r from-yellow-400 to-yellow-500
                       text-black font-medium"
          >
            Book Now
          </Link>
        </ul>
      </div>

    </header>
  );
}
