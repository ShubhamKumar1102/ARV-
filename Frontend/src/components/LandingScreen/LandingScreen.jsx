// eslint-disable-next-line no-unused-vars
import React from "react";

// eslint-disable-next-line react/prop-types
const HomePage = ({ onScrollToQuoteForm }) => {
  return (
    <div className="flex flex-col justify-center items-center min-h-screen w-screen bg-gradient-to-br from-[#1a2a6c] to-[#007bff] text-white text-center p-5">
      <div className="flex flex-col justify-center items-center w-full h-full p-4 space-y-4">
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-semibold text-[#f1f1f1]">
          We Deliver
        </h2>
        <h1 className="text-4xl md:text-6xl lg:text-7xl xl:text-7xl font-bold leading-tight">
          World-Class Reliable <span className="text-green-300">Earthing</span>{" "}
          Solutions <br />
          On-Time In-Budget
          <hr className="mt-6 my-4 border-t-4 border-[#f7f7f7] w-3/4 mx-auto" />
        </h1>

        <p className="text-base md:text-lg lg:text-xl xl:text-2xl max-w-3xl mx-auto mb-10 text-gray-200">
          As <span className="text-orange-400">Jharkhand #1</span>{" "} provider of all earthing solutions, join over 300+
          businesses that rely on us for industry-standard equipment. With our
          expertise and cutting-edge technology, you’re always one step ahead in
          ensuring operational safety and efficiency.
        </p>
        {/* Button to scroll to the quote form */}
        <button
          onClick={onScrollToQuoteForm}
          className="px-8 py-4 md:px-6 md:py-3 lg:px-6 lg:py-3 bg-[#1a2a6c] text-white border-none rounded-lg cursor-pointer text-lg md:text-base font-semibold transition-transform duration-300 ease-in-out transform hover:scale-105 hover:shadow-lg"
        >
          Get a Quote in 24 Hours
        </button>
      </div>
    </div>
  );
};

export default HomePage;
