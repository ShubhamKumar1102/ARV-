// eslint-disable-next-line no-unused-vars
import React from "react";
import {
  FaFootballBall,
  FaLaptopCode,
  FaBuilding,
  FaGasPump,
  FaGraduationCap,
  FaHeartbeat,
  FaDumbbell,
  FaShoppingCart,
} from "react-icons/fa";
import { IoHomeSharp } from "react-icons/io5";
import { FaShoppingBag } from "react-icons/fa";
import { PiFactoryFill } from "react-icons/pi";

const industries = [
  {
    icon: <FaBuilding className="text-4xl text-blue-500" />,
    label: "Business",
  },
  {
    icon: <FaShoppingBag className="text-4xl text-blue-500" />,
    label: "Shops",
  },
  {
    icon: <FaFootballBall className="text-4xl text-blue-500" />,
    label: "Sports Complex",
  },
  {
    icon: <FaLaptopCode className="text-4xl text-blue-500" />,
    label: "IT Sector",
  },
  {
    icon: <FaGasPump className="text-4xl text-blue-500" />,
    label: "Oil and Natural Gas",
  },
  {
    icon: <FaGraduationCap className="text-4xl text-blue-500" />,
    label: "Education",
  },
  {
    icon: <FaHeartbeat className="text-4xl text-blue-500" />,
    label: "Healthcare",
  },
  { icon: <FaDumbbell className="text-4xl text-blue-500" />, label: "Fitness" },
  {
    icon: <FaShoppingCart className="text-4xl text-blue-500" />,
    label: "Shopping Malls",
  },
  {
    icon: <IoHomeSharp className="text-4xl text-blue-500" />,
    label: "Home",
  },
  {
    icon: <PiFactoryFill className="text-4xl text-blue-500" />,
    label: "Factory",
  },
];

const Industries = () => {
  return (
    <section
      id="Work"
      className="text-center py-20 px-4 md:px-8 lg:px-16 max-w-6xl mx-auto"
    >
      <h2 className="text-4xl font-bold mb-6">
        Industries We Have Worked With
      </h2>
      <p className="text-gray-500 text-lg max-w-3xl mx-auto mb-16">
        At ARV Earthing, we pride ourselves on delivering top-notch earthing
        solutions across a diverse range of industries. Our expertise extends to
        various sectors, ensuring that we meet the unique needs of each industry
        with precision and excellence.
      </p>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
        {industries.map((industry, index) => (
          <div
            key={index}
            className="bg-blue-50 rounded-xl p-6 text-center shadow-md hover:transform hover:translate-y-2 transition-all duration-300"
          >
            <div className="mb-4">{industry.icon}</div>
            <p className="text-blue-500 text-lg font-semibold">
              {industry.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Industries;
