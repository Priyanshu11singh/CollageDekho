import { Link } from "react-router-dom";
import Footer from "../components/Footer";

const colleges = [
  {
    name: "SRCC Delhi",
    location: "Delhi",
    rating: "4.9",
    img: "/assets/colleges/srcc.jpg",
  },
  {
    name: "Hansraj College",
    location: "Delhi",
    rating: "4.8",
    img: "/assets/colleges/hansraj.jpg",
  },
  {
    name: "Loyola College",
    location: "Chennai",
    rating: "4.7",
    img: "/assets/colleges/loyola.jpg",
  },
  {
    name: "Christ University",
    location: "Bangalore",
    rating: "4.6",
    img: "/assets/colleges/christ.jpg",
  },
];

function Commerce() {
  return (
    <>
    <div className="px-6 py-16 max-w-7xl mx-auto space-y-16">

      {/* 🔥 HERO */}
      <div className="bg-gradient-to-r from-green-600 to-emerald-400 text-white p-10 rounded-3xl shadow-lg">
        <h1 className="text-4xl md:text-5xl font-bold mb-3">
          Commerce Admissions 💰
        </h1>
        <p className="text-lg opacity-90 mb-6">
          Build a career in finance, business, and accounting with top commerce programs.
        </p>

        <div className="flex gap-8 flex-wrap">
          <div>
            <h2 className="text-2xl font-bold">300+</h2>
            <p className="text-sm opacity-80">Commerce Colleges</p>
          </div>
          <div>
            <h2 className="text-2xl font-bold">5+ Courses</h2>
            <p className="text-sm opacity-80">Top Programs</p>
          </div>
          <div>
            <h2 className="text-2xl font-bold">₹3L - ₹15L</h2>
            <p className="text-sm opacity-80">Avg Salary</p>
          </div>
        </div>
      </div>

      {/* 📘 ABOUT */}
      <div className="bg-white p-8 rounded-2xl shadow-sm">
        <h2 className="text-2xl font-semibold mb-3">What is Commerce?</h2>
        <p className="text-gray-600 mb-6">
          Commerce focuses on business, finance, accounting, and economics.
          It prepares students for careers in banking, corporate sector,
          entrepreneurship, and financial services.
        </p>

        {/* 🔥 Top Courses */}
        <h3 className="text-lg font-semibold text-green-600 mb-3">
          📊 Top Commerce Courses
        </h3>

        <div className="flex flex-wrap gap-3 mb-6">
          {["B.Com", "M.Com", "BBA", "CA", "CS", "CFA"].map((course) => (
            <span className="px-4 py-2 bg-green-100 text-green-700 rounded-full font-medium">
              {course}
            </span>
          ))}
        </div>

        {/* 📘 Specializations */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 text-gray-600">
          {[
            "Accounting",
            "Finance",
            "Banking",
            "Taxation",
            "Economics",
            "Business Analytics",
          ].map((spec) => (
            <div className="p-3 bg-gray-50 rounded-lg text-sm">
              {spec}
            </div>
          ))}
        </div>
      </div>

      {/* 🏫 COLLEGES */}
      <div>
        <h2 className="text-2xl font-semibold mb-6">Top Commerce Colleges</h2>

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

                <button className="mt-3 text-green-600 text-sm font-medium">
                  View Details →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 📝 EXAMS */}
      <div>
        <h2 className="text-2xl font-semibold mb-4">Commerce Exams & Certifications</h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {["CA", "CS", "CMA", "CFA"].map((exam) => (
            <div className="p-4 bg-gray-100 rounded-lg text-center font-medium hover:bg-gray-200 transition">
              {exam}
            </div>
          ))}
        </div>
      </div>

      {/* 🚀 CTA */}
      <div className="text-center">
        <Link to="/apply">
          <button className="px-8 py-3 bg-gradient-to-r from-green-600 to-emerald-400 text-white rounded-full shadow-lg hover:scale-105 transition">
            Apply for Commerce 🚀
          </button>
        </Link>
      </div>

    </div>
    <Footer />
    </>
  );
}

export default Commerce;