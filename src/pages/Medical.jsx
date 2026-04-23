import { Link } from "react-router-dom";
import Footer from "../components/Footer";

const colleges = [
  {
    name: "AIIMS Delhi",
    location: "Delhi",
    rating: "4.9",
    img: "https://source.unsplash.com/400x250/?hospital",
  },
  {
    name: "CMC Vellore",
    location: "Tamil Nadu",
    rating: "4.8",
    img: "https://source.unsplash.com/400x250/?medical,college",
  },
  {
    name: "KGMU",
    location: "Lucknow",
    rating: "4.6",
    img: "https://source.unsplash.com/400x250/?clinic",
  },
  {
    name: "JIPMER",
    location: "Puducherry",
    rating: "4.7",
    img: "https://source.unsplash.com/400x250/?hospital,building",
  },
];

function Medical() {
  return (
    <>
    <div className="px-6 py-16 max-w-7xl mx-auto space-y-16">

      {/* 🔥 HERO */}
      <div className="bg-gradient-to-r from-red-500 to-pink-500 text-white p-10 rounded-3xl shadow-lg">
        <h1 className="text-4xl md:text-5xl font-bold mb-3">
          Medical Admissions 🩺
        </h1>
        <p className="text-lg opacity-90 mb-6">
          Start your journey in the healthcare field with top medical colleges and courses.
        </p>

        <div className="flex gap-8 flex-wrap">
          <div>
            <h2 className="text-2xl font-bold">300+</h2>
            <p className="text-sm opacity-80">Medical Colleges</p>
          </div>
          <div>
            <h2 className="text-2xl font-bold">5+ Exams</h2>
            <p className="text-sm opacity-80">Entrance Tests</p>
          </div>
          <div>
            <h2 className="text-2xl font-bold">₹6L - ₹25L</h2>
            <p className="text-sm opacity-80">Avg Salary</p>
          </div>
        </div>
      </div>

      {/* 📘 ABOUT */}
      <div className="bg-white p-8 rounded-2xl shadow-sm">
        <h2 className="text-2xl font-semibold mb-3">What is Medical?</h2>
        <p className="text-gray-600 mb-6">
          Medical field focuses on diagnosing, treating, and preventing diseases.
          It is one of the most respected and rewarding career paths.
        </p>

        {/* 🔥 Top Courses */}
        <h3 className="text-lg font-semibold text-red-600 mb-3">
          🩺 Top Medical Courses
        </h3>

        <div className="flex flex-wrap gap-3 mb-6">
          {["MBBS", "BDS", "BAMS", "BHMS", "Nursing"].map((course) => (
            <span className="px-4 py-2 bg-red-100 text-red-600 rounded-full font-medium">
              {course}
            </span>
          ))}
        </div>

        {/* 📘 Other Courses */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 text-gray-600">
          {[
            "Pharmacy",
            "Physiotherapy",
            "Radiology",
            "Lab Technology",
            "Public Health",
          ].map((course) => (
            <div className="p-3 bg-gray-50 rounded-lg text-sm">
              {course}
            </div>
          ))}
        </div>
      </div>

      {/* 🏫 COLLEGES */}
      <div>
        <h2 className="text-2xl font-semibold mb-6">Top Medical Colleges</h2>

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

                <button className="mt-3 text-red-600 text-sm font-medium">
                  View Details →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 📝 EXAMS */}
      <div>
        <h2 className="text-2xl font-semibold mb-4">Medical Entrance Exams</h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {["NEET", "AIIMS", "JIPMER", "PGIMER"].map((exam) => (
            <div className="p-4 bg-gray-100 rounded-lg text-center font-medium hover:bg-gray-200 transition">
              {exam}
            </div>
          ))}
        </div>
      </div>

      {/* 🚀 CTA */}
      <div className="text-center">
        <Link to="/apply">
          <button className="px-8 py-3 bg-gradient-to-r from-red-500 to-pink-500 text-white rounded-full shadow-lg hover:scale-105 transition">
            Apply for Medical 🚀
          </button>
        </Link>
      </div>

    </div>
    <Footer/>
    </>
  );
}

export default Medical;