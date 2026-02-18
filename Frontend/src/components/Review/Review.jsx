// eslint-disable-next-line no-unused-vars
import React, { useState } from "react";
import { FaQuoteLeft, FaQuoteRight } from "react-icons/fa";

const reviewsData = [
  {
    name: "Rajendra Prasad Sharma",
    image: "https://www.groovyweb.co/uploads/testimony/1626170806-my.png",
    review:
      "ARV Enterprises provided exceptional earthing solutions for our project. Their expertise ensured that the installation was seamless and the results were impressive. The enhanced safety and reliability of our systems have been remarkable. The convenience of working with their professional team has made this a very positive experience. We highly recommend ARV for any earthing needs.",
  },

  {
    name: "Ravi Prakash Pandey",
    image:
      "https://www.groovyweb.co/uploads/testimony/1626263296-IMG-20200222-WA0010_2%20(1)%20(1).jpg",
    review:
      "The earthing system installed by ARV Enterprises has been outstanding. Their attention to detail and the ease of the installation process were greatly appreciated. The quality of the earthing solutions has brought significant improvements to our system’s safety. The convenience and professionalism of the ARV team made the whole experience smooth and hassle-free. Highly recommend their services.",
  },

  {
    name: "Mohit ",
    image:
      "https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png",
    review:
      "We are extremely satisfied with the earthing services provided by ARV Enterprises. Their products are top-quality, and the installation process was handled with great efficiency. The enhanced reliability and safety of our systems have been noticeable, and the convenience of working with such a skilled team has been a major benefit. ARV has set a high standard for earthing solutions.",
  },

  {
    name: "Rahul Jha",
    image: "https://www.groovyweb.co/uploads/testimony/1640762130-nirav.jpeg",
    review:
      "ARV Enterprises delivered excellent earthing solutions for our needs. The professional installation process was completed smoothly, and the quality of their products has ensured reliable and safe operations. The convenience of their service and the improvements in system performance have exceeded our expectations. We are very pleased with the results and highly recommend ARV.",
  },

  {
    name: "Harshit Kumar Ojha",
    image:
      "https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png",
    review:
      "Our experience with ARV Enterprises for earthing solutions was fantastic. The installation was straightforward and efficient, and the quality of their products has greatly improved our system’s safety. The convenience and professionalism of their team made the entire process smooth. We are very satisfied with the results and would recommend ARV for their reliable earthing solutions.",
  },

  {
    name: "Yash Pandey",
    image:
      "https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png",
    review:
      "The earthing services provided by ARV Enterprises were exceptional. The installation was handled with great skill, and the quality of their earthing solutions has enhanced our system’s safety and reliability. The convenience of their service and the professional approach of their team made the experience very positive. We are impressed with the results and highly recommend their services.",
  },

  {
    name: "Shivam Swaraj",
    image:
      "https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png",
    review:
      "ARV Enterprises has delivered top-notch earthing solutions for us. The installation was quick and efficient, and the quality of their products has significantly improved our system’s performance. The convenience and professionalism of their service were greatly appreciated. We are very happy with the results and recommend ARV for anyone seeking high-quality earthing solutions.",
  },
];

// eslint-disable-next-line react/prop-types
const ReviewCard = ({ name, image, review }) => (
  <div className="relative bg-blue-50 p-6 rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
    <div className="absolute top-0 left-0 right-0 flex justify-between items-center px-4 pt-4">
      <FaQuoteLeft className="text-blue-400 text-3xl md:text-4xl opacity-40" />
      <FaQuoteRight className="text-blue-400 text-3xl md:text-4xl opacity-40" />
    </div>
    <div className="flex flex-col items-center mt-8">
      <img src={image} alt={name} className="w-20 h-20 rounded-full mb-4" />
      <h3 className="text-lg font-semibold text-gray-800">{name}</h3>
      <p className="mt-4 text-gray-700 text-center">{review}</p>
    </div>
  </div>
);

const Reviews = () => {
  const [visibleReviews, setVisibleReviews] = useState(3); // Show 3 reviews initially

  const handleShowMore = () => {
    setVisibleReviews((prevVisibleReviews) =>
      prevVisibleReviews + 3 > reviewsData.length
        ? reviewsData.length
        : prevVisibleReviews + 3
    );
  };

  return (
    <section className="bg-blue-100 py-12 px-4">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-3xl font-bold text-blue-600 mb-6">
          Our Experience with ARV Enterprises
        </h2>
        <p className="text-lg text-gray-700 mb-12">
          Working with ARV Enterprises has been exceptional. Their dedication to
          quality and customer satisfaction is unparalleled. We’re excited to
          share our Clients positive feedback about this impactful
          collaboration.
        </p>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {reviewsData.slice(0, visibleReviews).map((review, index) => (
            <ReviewCard key={index} {...review} />
          ))}
        </div>
        {visibleReviews < reviewsData.length && (
          <div className="text-center mt-8">
            <button
              onClick={handleShowMore}
              className="bg-blue-600 text-white py-3 px-6 rounded-lg shadow-lg hover:bg-blue-700 transition-colors duration-300"
            >
              Show More
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Reviews;
