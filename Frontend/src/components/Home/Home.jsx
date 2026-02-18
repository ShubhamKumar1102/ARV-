// eslint-disable-next-line no-unused-vars
import React from "react";
import { assets } from "../../assets/assets"; // Make sure the path is correct

const HomePage = ({ onScrollToQuoteForm }) => {
  return (
    <div className="relative flex flex-col md:flex-row justify-center items-center min-h-screen w-screen bg-[#f0f4ff] p-5 overflow-hidden">
      <div className="relative z-10 flex flex-col items-center md:items-start max-w-3xl text-center md:text-left space-y-6">
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-black">
          ARV Company .. Earthing Solutions
        </h1>
        <p className="text-xl md:text-2xl lg:text-3xl text-gray-800">
          Elevate your safety and performance with our top-of-the-line earthing
          equipment. At ARV, <br />
          we specialize in delivering high-quality earthing solutions designed
          to protect your infrastructure and ensure reliable operations. Our
          state-of-the-art equipment is engineered to meet industry standards
          and provide you with the confidence you need in your electrical
          systems.
        </p>
        <div className="flex flex-col md:flex-row gap-4">
          <button
            onClick={onScrollToQuoteForm}
            className="bg-[#1a73e8] text-white py-3 px-6 rounded-lg text-lg font-semibold hover:bg-[#0c53b7] transition"
          >
            FREE CONSULTATION
          </button>
        </div>
      </div>
      <div className="relative z-10 w-full md:w-1/2 lg:w-1/3 mt-10 md:mt-0">
        <img
          src={assets.hero2}
          alt="Hero"
          className="w-full h-auto rounded-lg "
        />
      </div>
      <div className="absolute inset-0 z-0">
        <img
          src={assets.background}
          alt="Background"
          className="w-full h-full object-cover object-center opacity-60"
        />
      </div>
    </div>
  );
};

export default HomePage;
