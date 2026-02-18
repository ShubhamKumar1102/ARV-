// eslint-disable-next-line no-unused-vars
import React, { useState } from "react";
import { FaAngleRight, FaAngleDown } from "react-icons/fa";

const Faq = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const handleQuestionClick = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="py-12 px-5 max-w-6xl mx-auto">
      <h2 className="text-4xl font-extrabold mb-6 text-center">
        Frequently Asked Questions
      </h2>
      <p className="text-lg text-center mb-10">
        We hope these clear your doubts, but if you still have any questions,
        feel free to write us mail at{" "}
        <a href="arverath55@gmail.com" className="text-blue-600 underline">
          arverath55@gmail.com
        </a>
      </p>
      {faqData.map((item, index) => (
        <div
          key={index}
          className={`border-b border-gray-200 py-4 transition-all duration-300 ${
            activeIndex === index ? "bg-blue-50" : ""
          }`}
        >
          <h3
            className="text-lg font-semibold flex items-center cursor-pointer hover:bg-blue-50 rounded-lg p-2"
            onClick={() => handleQuestionClick(index)}
          >
            {activeIndex === index ? (
              <FaAngleDown className="text-blue-400 mr-3 transform transition-transform duration-300" />
            ) : (
              <FaAngleRight className="text-blue-400 mr-3 transform transition-transform duration-300" />
            )}
            {item.question}
          </h3>
          {activeIndex === index && (
            <p className="text-base text-gray-700 mt-3 transition-all duration-300 ease-in-out">
              {item.shortAnswer}
            </p>
          )}
        </div>
      ))}
    </section>
  );
};

const faqData = [
  {
    question: "What is earthing?",
    shortAnswer:
      "Earthing is the process of connecting the non-current carrying parts of electrical equipment to the ground to ensure safety and prevent electrical shock.",
  },
  {
    question: "Why is earthing important?",
    shortAnswer:
      "Earthing provides a safe path for fault currents to flow to the ground, reducing the risk of electric shock and preventing damage to electrical equipment.",
  },
  {
    question: "What is a lightning arrester?",
    shortAnswer:
      "A lightning arrester is a device designed to protect electrical systems from lightning strikes by diverting the high voltage away from the system and safely discharging it to the ground.",
  },
  {
    question: "How does a lightning arrester work?",
    shortAnswer:
      "It creates a low-resistance path to the ground during a lightning strike, allowing the electrical surge to pass safely away from sensitive equipment.",
  },
  {
    question: "What are the types of lightning arresters?",
    shortAnswer:
      "Common types include conventional lightning arresters and ESE (Early Streamer Emission) lightning arresters.",
  },
  {
    question:
      "What is the difference between ESE and conventional lightning arresters?",
    shortAnswer:
      "ESE arresters intercept lightning strikes before they reach the structure, while conventional arresters protect by diverting the surge after it has reached the system.",
  },
  {
    question: "What materials are commonly used for earthing?",
    shortAnswer:
      "Common materials include copper, galvanized steel, and stainless steel, known for their conductivity and durability.",
  },
  {
    question: "What is a ground rod?",
    shortAnswer:
      "A ground rod is a metal rod driven into the ground to create a connection with the earth for grounding electrical systems.",
  },
  {
    question: "How often should earthing systems be tested?",
    shortAnswer:
      "Earthing systems should be tested regularly, typically every 1-2 years, to ensure they are functioning correctly and providing adequate protection.",
  },
  {
    question: "What is the purpose of chemical earthing?",
    shortAnswer:
      "Chemical earthing uses a mixture of chemicals to improve soil conductivity and reduce maintenance needs, enhancing the effectiveness of the earthing system..",
  },
];

export default Faq;
