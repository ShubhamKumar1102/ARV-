// eslint-disable-next-line no-unused-vars
import React, { useState } from "react";
import logo from "../../assets/ARV_logo.png";

// eslint-disable-next-line react/prop-types
const Navbar = ({ onScrollToQuoteForm }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleToggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  return (
    <div className="relative">
      <nav className="fixed top-0 left-0 w-full bg-blue-300 text-white shadow-lg z-50">
        <div className="flex justify-between items-center px-6 py-4">
          {/* Logo and Brand Name */}
          <div className="flex items-center space-x-4">
            <img src={logo} alt="Logo" className="w-20 h-auto" />
            {/* Ensuring visibility on all screen sizes */}
            <div className="flex flex-col font-semibold text-cyan-950">
              <span className="text-3xl font-bold italic">ARV</span>
              <span className="text-sm">ARV Enterprises</span>
            </div>
          </div>
          {/* Menu Toggle Button */}
          <div className="md:hidden flex items-center">
            <button
              className="text-3xl focus:outline-none"
              onClick={handleToggleMenu}
            >
              {menuOpen ? "✖" : "☰"}
            </button>
          </div>
          {/* Navigation Links */}
          <div
            className={`fixed inset-0 top-0 left-0 bg-slate-500 bg-opacity-95 md:bg-blue-300 md:bg-opacity-100 md:relative md:flex md:items-center md:space-x-6 md:w-auto md:top-0 md:left-0 md:shadow-none ${
              menuOpen ? "block" : "hidden"
            }`}
            style={{ top: menuOpen ? "7rem" : "0" }} // Adjust top position for mobile
          >
            <div className="flex flex-col items-center justify-center w-full h-full space-y-4 md:flex-row md:space-y-0 md:space-x-6">
              <a
                href="#Servces"
                className="block px-6 py-3 text-lg font-semibold text-slate-800 hover:bg-slate-300"
              >
                Services
              </a>
              <a
                href="#Work"
                className="block px-6 py-3 text-lg font-semibold text-slate-800 hover:bg-slate-300"
              >
                Our Works
              </a>
              <a
                href="#Company"
                className="block px-6 py-3 text-lg font-semibold text-slate-800 hover:bg-slate-300"
              >
                Company
              </a>
              {/* Trigger scrolling to the quote form */}
              <button
                onClick={onScrollToQuoteForm}
                className="block px-6 py-3 text-lg text-white bg-blue-600 rounded-md hover:bg-blue-700"
              >
                GET A QUOTE
              </button>
            </div>
          </div>
        </div>
      </nav>
      <div className="pt-16">{/* The rest of your content goes here */}</div>
    </div>
  );
};

export default Navbar;
