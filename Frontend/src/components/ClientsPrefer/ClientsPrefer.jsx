// eslint-disable-next-line no-unused-vars
import React from "react";
import {
  FaGlobe,
  FaDollarSign,
  FaBolt,
  FaComments,
  FaWrench,
  FaClock,
} from "react-icons/fa";

const ClientsPrefer = () => {
  return (
    <div id="Company" className="py-16 px-4 bg-blue-100">
      <div className="text-center max-w-4xl mx-auto pb-12">
        <h2 className="text-lg text-blue-900 font-semibold mb-2">
          Reasons our Clients Prefer Us as
        </h2>
        <h1 className="text-3xl text-blue-950 font-extrabold mb-6">
          ARV Company
        </h1>
        <p className="text-gray-600 leading-relaxed mx-auto max-w-3xl">
          At A R V Enterprises, our clients value our commitment to delivering
          reliable and effective earthing solutions tailored to their specific
          needs. Our extensive industry knowledge and focus on quality ensure
          that we provide unparalleled protection for your electrical systems.
          We pride ourselves on our ability to respond swiftly to requests,
          addressing any challenges with precision and expertise. Our team’s
          dedication to understanding your unique requirements allows us to
          offer customized solutions that meet the highest standards of safety
          and performance. With a comprehensive range of products and services,
          we are equipped to handle both current and future needs, all while
          maintaining cost-effective pricing. Our streamlined communication and
          problem-solving capabilities foster a collaborative and satisfying
          experience, providing you with peace of mind and confidence in our
          solutions. Engage with A R V Earthing to experience the difference our
          expertise and commitment make.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
        {statsData.map((stat, index) => (
          <div
            key={index}
            className="bg-white rounded-lg p-6 text-center shadow-lg transform transition hover:-translate-y-2 hover:shadow-xl"
          >
            <div className="text-4xl text-blue-600 mb-4 mx-auto">
              {stat.icon}
            </div>
            <h3 className="text-xl text-gray-800 font-semibold mb-3">
              {stat.title}
            </h3>
            <p className="text-gray-600">{stat.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

const statsData = [
  {
    icon: <FaGlobe />,
    title: "Expertise in Earthing Solutions",
    description:
      "At ARV, we have invested significantly in expanding our team of experts, ensuring that we deliver top-notch earthing solutions with unparalleled knowledge and precision. Our team is dedicated to providing reliable and innovative products tailored to meet your specific needs.",
  },
  {
    icon: <FaDollarSign />,
    title: "Cost-Effective Solutions ",
    description:
      "We are committed to offering high-quality earthing systems at competitive prices. Our cost-effective solutions make us the partner of choice for businesses seeking both exceptional value and superior performance.",
  },
  {
    icon: <FaClock />,
    title: "Agile and Timely Execution",
    description:
      " Our agile approach to project management ensures that we handle every project with efficiency and flexibility. We focus on delivering solutions on time without compromising on quality, so you can rely on us for timely and effective results.",
  },
  {
    icon: <FaComments />,
    title: "Clear and Regular Communication",
    description:
      "We prioritize seamless communication by using the channels that work best for you. Our proactive and transparent communication keeps you informed and involved throughout the process, making collaboration smooth and straightforward.",
  },
  {
    icon: <FaWrench />,
    title: "Comprehensive Post-Installation Support",
    description:
      " Our commitment to your satisfaction extends beyond installation. We provide thorough post-development support to ensure that your earthing systems continue to perform optimally, allowing you to focus on your core business activities with confidence.",
  },
  {
    icon: <FaBolt />,
    title: "Reliable and Innovative Solutions",
    description:
      " With a focus on quality and innovation, we deliver earthing solutions that meet industry standards and provide enhanced safety and reliability. Our continuous investment in technology and expertise ensures that you receive cutting-edge solutions tailored to your specific requirements.",
  },
];

export default ClientsPrefer;
