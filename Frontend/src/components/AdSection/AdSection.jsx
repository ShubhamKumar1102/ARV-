// eslint-disable-next-line no-unused-vars
import React from "react";
import { assets } from "../../assets/assets";

// eslint-disable-next-line react/prop-types
const AdSection = ({ onScrollToQuoteForm }) => {
  return (
    <div className="flex flex-col md:flex-row justify-center items-center max-w-6xl mx-auto p-5 bg-white">
      <div className="flex-1 p-5 flex flex-col items-center md:items-start">
        <h2 className="text-2xl md:text-3xl font-bold mb-4 text-center md:text-left">
          Are You Looking for Reliable Earthing Solutions?
        </h2>
        <p className="text-base text-gray-600 mb-6 text-center md:text-left">
          At A R V Earthing, we have a team of experienced professionals ready
          to provide top-quality earthing solutions tailored to your needs.
          Whether you require lightning arresters, grounding systems, or
          comprehensive earthing solutions, we have the expertise to meet your
          requirements. Click the button below to get in touch with us, and
          share your project details. We look forward to discussing how we can
          ensure your electrical systems are safe and reliable.
        </p>
        <h3 className="text-2xl text-blue-700 font-semibold mb-6 text-center md:text-left">
          Why ARV?
        </h3>
        <div className="flex flex-wrap justify-center gap-4 mb-6">
          {statsData.map((stat, index) => (
            <div
              key={index}
              className="flex-1 min-w-[120px] bg-blue-200 text-black text-center rounded-lg p-4"
            >
              <h4 className="text-2xl font-bold mb-2">{stat.number}</h4>
              <p className="text-sm">{stat.description}</p>
            </div>
          ))}
        </div>
        <button
          onClick={onScrollToQuoteForm}
          className="mt-6 bg-blue-600 text-white px-5 py-3 rounded-lg hover:bg-blue-800 transition duration-300"
        >
          GET YOUR EARTHING SOLUTIONS
        </button>
      </div>
      <div className="flex-1 md:flex-none bg-blue-600 rounded-lg mt-8 md:mt-0 flex justify-center items-center p-5">
        <img
          src={assets.AdImg}
          alt="Ad Section"
          className="w-full max-w-xs rounded-lg"
        />
      </div>
    </div>
  );
};

const statsData = [
  { number: "500+", description: "Project Delivered" },
  { number: "250+", description: "Happy Clients" },
  { number: "99%", description: "Client Satisfaction Rate" },
  { number: "50%", description: "Recurring Clients" },
  { number: "150%", description: "Average Company Growth" },
  { number: "40+", description: "5 Star Ratings on Social Media" },
  { number: "100+", description: "In-House Install" },
];

export default AdSection;
