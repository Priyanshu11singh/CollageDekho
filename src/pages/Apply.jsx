import { useState } from "react";

function Apply() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    course: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(form);
    alert("Application Submitted ✅");
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-6 py-16">

      <div className="w-full max-w-3xl bg-white p-8 rounded-2xl shadow-lg">

        {/* Heading */}
        <h1 className="text-3xl font-bold text-center mb-2">
          Apply for Admission 🎓
        </h1>

        <p className="text-gray-500 text-center mb-8">
          Fill the form below and our counsellor will contact you
        </p>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">

          {/* Name */}
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            onChange={handleChange}
            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />

          {/* Email */}
          <input
            type="email"
            name="email"
            placeholder="Email Address"
            onChange={handleChange}
            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />

          {/* Phone */}
          <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            onChange={handleChange}
            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />

          {/* Course */}
          <select
            name="course"
            onChange={handleChange}
            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          >
            <option value="">Select Course</option>
            <option>BCA</option>
            <option>MCA</option>
            <option>B.Tech</option>
            <option>MBA</option>
          </select>

          {/* File Upload */}
          <input
            type="file"
            className="w-full p-3 border rounded-lg"
          />

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full py-3 rounded-lg bg-gradient-to-r from-blue-600 to-teal-400 text-white font-medium shadow-md hover:scale-105 transition"
          >
            Submit Application 🚀
          </button>

        </form>
      </div>
    </div>
  );
}

export default Apply;