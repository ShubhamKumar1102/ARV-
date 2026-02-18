// eslint-disable-next-line no-unused-vars
import React from "react";
import {
  FaInstagram,
  FaFacebookF,
  FaWhatsapp,
  FaEnvelope,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white py-10 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Company Name and Tagline */}
        <div className="text-center mb-8">
          <h3 className="text-2xl font-bold mb-1">ARV Enterprises</h3>
          <p className="text-lg italic text-gray-400">
            ARV: Where Your Safety Meets Our Trust, Lighting the Way to a
            Brighter Tomorrow.
          </p>
        </div>

        {/* Navigation Links */}
        <div className="text-center mb-8">
          <nav>
            <ul className="flex justify-center space-x-6">
              <li>
                <a
                  href="#Servces"
                  className="text-gray-400 hover:text-gray-300"
                >
                  Services
                </a>
              </li>
              <li>
                <a href="#Work" className="text-gray-400 hover:text-gray-300">
                  Work
                </a>
              </li>
              <li>
                <a
                  href="#Company"
                  className="text-gray-400 hover:text-gray-300"
                >
                  Company
                </a>
              </li>
              <li>
                <a href="#Career" className="text-gray-400 hover:text-gray-300">
                  Career
                </a>
              </li>
            </ul>
          </nav>
        </div>

        {/* Social Media Icons */}
        <div className="flex justify-center mb-8">
          <a
            href="https://www.instagram.com"
            className="text-white mx-2 text-3xl hover:text-gray-400"
            aria-label="Instagram"
          >
            <FaInstagram />
          </a>
          <a
            href="https://www.facebook.com"
            className="text-white mx-2 text-3xl hover:text-gray-400"
            aria-label="Facebook"
          >
            <FaFacebookF />
          </a>
          <a
            href="https://twitter.com"
            className="text-white mx-2 text-3xl hover:text-gray-400"
            aria-label="Twitter"
          >
            <FaXTwitter />
          </a>
          <a
            href="https://wa.me/yourwhatsappnumber"
            className="text-white mx-2 text-3xl hover:text-gray-400"
            aria-label="WhatsApp"
          >
            <FaWhatsapp />
          </a>
          <a
            href="mailto:your-email@example.com"
            className="text-white mx-2 text-3xl hover:text-gray-400"
            aria-label="Email"
          >
            <FaEnvelope />
          </a>
        </div>

        {/* Professional Credits */}
        {/* <div className="text-center text-gray-400 text-sm mb-4">
          Developed by{" "}
          <span className="font-semibold text-amber-200">Deep Pal</span>
        </div> */}

        {/* Copyright Notice */}
        <div className="text-center text-gray-400 text-sm">
          &copy; {new Date().getFullYear()}{" "}
          <span className="font-semibold">ARV Enterprises</span>. All rights
          reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
