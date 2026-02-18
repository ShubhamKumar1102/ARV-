// eslint-disable-next-line no-unused-vars
import React, { useState } from "react";

const QuoteForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    email: "",
    organization: "",
    selectedOptions: [],
    description: "",
    address: "",
    state: "",
    budget: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleOptionChange = (option) => {
    let newOptions = [...formData.selectedOptions];
    if (newOptions.includes(option)) {
      newOptions = newOptions.filter((item) => item !== option);
    } else {
      if (newOptions.length < 5) {
        newOptions.push(option);
      }
    }
    setFormData({ ...formData, selectedOptions: newOptions });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(
        "https://arv-ent.onrender.com/api/v1/submit-form",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      const result = await response.json();
      if (response.ok) {
        console.log(result.message);
        alert("Form submitted successfully!");
        setFormData({
          name: "",
          mobile: "",
          email: "",
          organization: "",
          selectedOptions: [],
          description: "",
          address: "",
          state: "",
          budget: "",
        });
      } else {
        console.error("Server responded with error:", result);
        alert(
          "Failed to submit the form. " +
            (result.message || "Please try again.")
        );
      }
    } catch (error) {
      console.error("Error submitting the form:", error);
      alert("Error submitting the form. " + error.message);
    }
  };

  const options = [
    "House",
    "Building",
    "Office",
    "Industrial Area",
    "Small Company",
    "School",
    "College",
    "Hospital",
    "Shopping Mall",
    "Lift",
    "Sports Complex",
  ];

  const states = [
    "Andhra Pradesh",
    "Arunachal Pradesh",
    "Assam",
    "Bihar",
    "Chhattisgarh",
    "Goa",
    "Gujarat",
    "Haryana",
    "Himachal Pradesh",
    "Jharkhand",
    "Karnataka",
    "Kerala",
    "Madhya Pradesh",
    "Maharashtra",
    "Manipur",
    "Meghalaya",
    "Mizoram",
    "Nagaland",
    "Odisha",
    "Punjab",
    "Rajasthan",
    "Sikkim",
    "Tamil Nadu",
    "Telangana",
    "Tripura",
    "Uttar Pradesh",
    "Uttarakhand",
    "West Bengal",
  ];

  const servicesOptions = [
    "ESE Type Lightning Arrester",
    "Conventional Lightning Arrester",
    "Plate Earthing",
    "Pipe Earthing",
    "Rod Earthing",
    "Chemical Earthing",
    "Home and Building Wiring",
    "Electrical Maintenance Work",
  ];

  return (
    <div className="max-w-4xl mx-auto my-8 p-6 bg-gray-100 border-2 border-blue-500 rounded-xl shadow-lg">
      <h1 className="text-3xl font-bold text-blue-600 text-center mb-4">
        Let’s Start This Project Together
      </h1>
      <hr className="my-4" />
      <p className="text-lg text-gray-700 text-center mb-6">
        Fill in the details below, and our team will get back to you within one
        business day! We look forward to partnering with you to provide
        top-quality earthing solutions.
      </p>
      <form onSubmit={handleSubmit} className="flex flex-col gap-6">
        {/* Name and Mobile */}
        <div className="flex flex-wrap gap-6">
          <div className="flex-1 min-w-[250px]">
            <label className="block text-gray-700">Name:</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-md focus:border-blue-500"
              required
            />
          </div>
          <div className="flex-1 min-w-[250px]">
            <label className="block text-gray-700">Mobile Number:</label>
            <input
              type="tel"
              name="mobile"
              value={formData.mobile}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-md focus:border-blue-500"
              required
            />
          </div>
        </div>
        {/* Email and Organization */}
        <div className="flex flex-wrap gap-6">
          <div className="flex-1 min-w-[250px]">
            <label className="block text-gray-700">Email ID:</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-md focus:border-blue-500"
            />
          </div>
          <div className="flex-1 min-w-[250px]">
            <label className="block text-gray-700">Organization Name:</label>
            <input
              type="text"
              name="organization"
              value={formData.organization}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-md focus:border-blue-500"
              required
            />
          </div>
        </div>
        {/* Service and Options */}
        <div className="flex flex-wrap gap-6">
          <div className="flex-1 min-w-[250px]">
            <label className="block text-gray-700">Service:</label>
            <select
              name="budget"
              value={formData.budget}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-md focus:border-blue-500"
              required
            >
              <option value="">Select Service</option>
              {servicesOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>
        </div>
        {/* Checkboxes */}
        <div>
          <label className="block text-gray-700">Select Options (max 5):</label>
          <div className="flex flex-wrap gap-4 mt-2">
            {options.map((option) => (
              <label key={option} className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={formData.selectedOptions.includes(option)}
                  onChange={() => handleOptionChange(option)}
                  className="form-checkbox text-blue-600"
                />
                {option}
              </label>
            ))}
          </div>
        </div>
        {/* Address and State */}
        <div className="flex flex-wrap gap-6">
          <div className="flex-1 min-w-[250px]">
            <label className="block text-gray-700">Address:</label>
            <input
              type="text"
              name="address"
              value={formData.address}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-md focus:border-blue-500"
              required
            />
          </div>
          <div className="flex-1 min-w-[250px]">
            <label className="block text-gray-700">State:</label>
            <select
              name="state"
              value={formData.state}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-md focus:border-blue-500"
              required
            >
              <option value="">Select State</option>
              {states.map((state) => (
                <option key={state} value={state}>
                  {state}
                </option>
              ))}
            </select>
          </div>
        </div>
        {/* Description */}
        <div>
          <label className="block text-gray-700">Description:</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            className="w-full p-3 border border-gray-300 rounded-md focus:border-blue-500"
            rows="4"
          ></textarea>
        </div>
        <button
          type="submit"
          className="self-center px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700"
        >
          Submit
        </button>
        {/* Contact Info */}
        <div className="mt-6 pt-4 border-t border-gray-300 text-center text-gray-600">
          <h4 className="text-blue-600 text-lg font-semibold mb-2">
            Another way to connect:
          </h4>
          <div className="p-4 border border-gray-400 rounded-md bg-white">
            <p>Mail ID: arverath55@gmail.com</p>
            <p>Mobile: +91 70045 07990</p>
          </div>
        </div>
      </form>
    </div>
  );
};

export default QuoteForm;
