// eslint-disable-next-line no-unused-vars
import React from "react";
import { PiLightningABold } from "react-icons/pi";
import { PiLightningA } from "react-icons/pi";
import { ImInsertTemplate } from "react-icons/im";
import { GiChemicalDrop } from "react-icons/gi";
import { TbBackslash } from "react-icons/tb";
import { TbBorderCornerPill } from "react-icons/tb";

const services = [
  {
    title: "ESE Type Lightning Arrester",
    description:
      " Protects buildings from lightning strikes by intercepting and redirecting the electrical discharge.",
    icon: <PiLightningABold className="text-4xl text-blue-600" />, // TailwindCSS for Icon Styling
  },
  {
    title: "Conventional Lightning Arrester",
    description:
      " Provides traditional protection against lightning surges by diverting excess electrical energy safely to the ground.",
    icon: <PiLightningA className="text-4xl text-blue-600" />,
  },
  {
    title: "Plate Earthing",
    description:
      "Uses metal plates buried in the ground to establish a reliable grounding system for electrical safety.",
    icon: <ImInsertTemplate className="text-4xl text-blue-600" />,
  },
  {
    title: "Chemical Earthing",
    description:
      "Enhances earthing effectiveness with a chemical compound that improves conductivity and reduces maintenance.",
    icon: <GiChemicalDrop className="text-4xl text-blue-600" />,
  },
  {
    title: "Rod Earthing",
    description:
      "Uses metal rods driven into the ground to ensure proper grounding and safety.",
    icon: <TbBackslash className="text-4xl text-blue-600" />,
  },
  {
    title: "Pipe Earthing",
    description:
      "Implements grounded metal pipes to create a safe and effective earthing system.",
    icon: < TbBorderCornerPill className="text-4xl text-blue-600" />,
  },
];

// eslint-disable-next-line react/prop-types
const ServicesSection = ({ onScrollToQuoteForm }) => {
  return (
    <section id="Servces" className="py-16 bg-blue-50">
      <header className="text-center max-w-3xl mx-auto mb-10">
        <h2 className="text-3xl font-extrabold text-gray-900 mb-4">
          Our Services
        </h2>
        <p className="text-gray-600 text-lg py-1 px-2">
          At A R V Earthing, we offer a comprehensive range of earthing
          solutions and electrical services to meet your specific needs. Our
          expertise ensures that you receive the highest quality products and
          services for your safety and operational efficiency.
        </p>
      </header>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 px-6 max-w-6xl mx-auto">
        {services.map((service, index) => (
          <div
            className="bg-white rounded-lg p-6 shadow-md transform hover:-translate-y-2 transition-all duration-300"
            key={index}
          >
            <div className="flex justify-center mb-4">{service.icon}</div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">
              {service.title}
            </h3>
            <p className="text-gray-600">{service.description}</p>
          </div>
        ))}
      </div>
      <footer className="text-center mt-10">
        <button
          onClick={onScrollToQuoteForm}
          className="bg-blue-600 text-white py-3 px-6 rounded-md text-lg hover:bg-blue-700 transition duration-300"
        >
          Get a Free Consultation
        </button>
      </footer>
    </section>
  );
};

export default ServicesSection;
