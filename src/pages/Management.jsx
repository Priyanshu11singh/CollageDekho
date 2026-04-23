import { Link } from "react-router-dom";
import Footer from "../components/Footer";

const colleges = [
  {
    name: "IIM Ahmedabad",
    location: "Gujarat",
    rating: "4.9",
    img: "https://source.unsplash.com/400x250/?business,school",
  },
  {
    name: "IIM Bangalore",
    location: "Bangalore",
    rating: "4.8",
    img: "https://source.unsplash.com/400x250/?office,building",
  },
  {
    name: "XLRI Jamshedpur",
    location: "Jharkhand",
    rating: "4.7",
    img: "https://source.unsplash.com/400x250/?corporate",
  },
  {
    name: "NMIMS Mumbai",
    location: "Mumbai",
    rating: "4.6",
    img: "https://source.unsplash.com/400x250/?business,campus",
  },
];

function Management() {
  return (
    <>
    <div className="px-6 py-16 max-w-7xl mx-auto space-y-16">

      {/* 🔥 HERO */}
      <div className="bg-gradient-to-r from-purple-600 to-indigo-500 text-white p-10 rounded-3xl shadow-lg">
        <h1 className="text-4xl md:text-5xl font-bold mb-3">
          Management Admissions 💼
        </h1>
        <p className="text-lg opacity-90 mb-6">
          Build leadership skills and grow your career with top management programs.
        </p>

        <div className="flex gap-8 flex-wrap">
          <div>
            <h2 className="text-2xl font-bold">400+</h2>
            <p className="text-sm opacity-80">Business Schools</p>
          </div>
          <div>
            <h2 className="text-2xl font-bold">5+ Exams</h2>
            <p className="text-sm opacity-80">Entrance Tests</p>
          </div>
          <div>
            <h2 className="text-2xl font-bold">₹6L - ₹30L</h2>
            <p className="text-sm opacity-80">Avg Salary</p>
          </div>
        </div>
      </div>

      {/* 📘 ABOUT */}
      <div className="bg-white p-8 rounded-2xl shadow-sm">
        <h2 className="text-2xl font-semibold mb-3">What is Management?</h2>
        <p className="text-gray-600 mb-6">
          Management focuses on planning, organizing, and leading businesses.
          It prepares students for leadership roles in companies, startups,
          and global organizations.
        </p>

        {/* 🔥 Top Courses */}
        <h3 className="text-lg font-semibold text-purple-600 mb-3">
          📊 Top Management Courses
        </h3>

        <div className="flex flex-wrap gap-3 mb-6">
          {["BBA", "MBA", "PGDM", "Executive MBA"].map((course) => (
            <span className="px-4 py-2 bg-purple-100 text-purple-600 rounded-full font-medium">
              {course}
            </span>
          ))}
        </div>

        {/* 📘 Specializations */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 text-gray-600">
          {[
            "Marketing",
            "Finance",
            "Human Resources",
            "Operations",
            "International Business",
            "Entrepreneurship",
          ].map((spec) => (
            <div className="p-3 bg-gray-50 rounded-lg text-sm">
              {spec}
            </div>
          ))}
        </div>
      </div>

      {/* 🏫 COLLEGES */}
      <div>
        <h2 className="text-2xl font-semibold mb-6">Top Management Colleges</h2>

        <div className="grid md:grid-cols-3 gap-8">
          {colleges.map((college, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition"
            >
              <img
                src={college.img}
                alt={college.name}
                className="w-full h-40 object-cover"
              />

              <div className="p-4">
                <h3 className="font-semibold text-lg">{college.name}</h3>
                <p className="text-gray-500 text-sm">📍 {college.location}</p>
                <p className="text-yellow-500 text-sm mt-1">
                  ⭐ {college.rating} Rating
                </p>

                <button className="mt-3 text-purple-600 text-sm font-medium">
                  View Details →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 📝 EXAMS */}
      <div>
        <h2 className="text-2xl font-semibold mb-4">Management Entrance Exams</h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {["CAT", "XAT", "MAT", "CMAT", "GMAT"].map((exam) => (
            <div className="p-4 bg-gray-100 rounded-lg text-center font-medium hover:bg-gray-200 transition">
              {exam}
            </div>
          ))}
        </div>
      </div>

      {/* 🚀 CTA */}
      <div className="text-center">
        <Link to="/apply">
          <button className="px-8 py-3 bg-gradient-to-r from-purple-600 to-indigo-500 text-white rounded-full shadow-lg hover:scale-105 transition">
            Apply for Management 🚀
          </button>
        </Link>
      </div>

    </div>
    <Footer/>
    </>
  );
}

export default Management;