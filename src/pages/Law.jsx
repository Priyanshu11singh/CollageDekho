import { Link } from "react-router-dom";
import Footer from "../components/Footer";

const colleges = [
  {
    name: "NLU Delhi",
    location: "Delhi",
    rating: "4.9",
    img: "https://images.unsplash.com/photo-1596495578065-6e0763fa1178?w=800",
  },
  {
    name: "NLSIU Bangalore",
    location: "Bangalore",
    rating: "4.8",
    img: "https://images.unsplash.com/photo-1562774053-701939374585?w=800",
  },
  {
    name: "Symbiosis Law School",
    location: "Pune",
    rating: "4.7",
    img: "https://images.unsplash.com/photo-1576495199011-eb94736d05d6?w=800",
  },
  {
    name: "Jamia Millia Islamia",
    location: "Delhi",
    rating: "4.6",
    img: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=800",
  },
];
function Law() {
  return (
    <>
    <div className="px-6 py-16 max-w-7xl mx-auto space-y-16">

      {/* 🔥 HERO */}
      <div className="bg-gradient-to-r from-yellow-500 to-amber-400 text-white p-10 rounded-3xl shadow-lg">
        <h1 className="text-4xl md:text-5xl font-bold mb-3">
          Law Admissions ⚖️
        </h1>
        <p className="text-lg opacity-90 mb-6">
          Build a career in justice, advocacy, and legal services with top law colleges.
        </p>

        <div className="flex gap-8 flex-wrap">
          <div>
            <h2 className="text-2xl font-bold">200+</h2>
            <p className="text-sm opacity-80">Law Colleges</p>
          </div>
          <div>
            <h2 className="text-2xl font-bold">5+ Exams</h2>
            <p className="text-sm opacity-80">Entrance Tests</p>
          </div>
          <div>
            <h2 className="text-2xl font-bold">₹4L - ₹15L</h2>
            <p className="text-sm opacity-80">Avg Salary</p>
          </div>
        </div>
      </div>

      {/* 📘 ABOUT */}
      <div className="bg-white p-8 rounded-2xl shadow-sm">
        <h2 className="text-2xl font-semibold mb-3">What is Law?</h2>
        <p className="text-gray-600 mb-6">
          Law is a system of rules that are recognized by a particular country.
          It prepares students for careers in legal practice, judiciary, corporate law,
          and public service.
        </p>

        {/* 🔥 Top Courses */}
        <h3 className="text-lg font-semibold text-yellow-600 mb-3">
          ⚖️ Top Law Courses
        </h3>

        <div className="flex flex-wrap gap-3 mb-6">
          {["LLB", "BA LLB", "BBA LLB", "LLM"].map((course) => (
            <span className="px-4 py-2 bg-yellow-100 text-yellow-700 rounded-full font-medium">
              {course}
            </span>
          ))}
        </div>

        {/* 📘 Specializations */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 text-gray-600">
          {[
            "Criminal Law",
            "Corporate Law",
            "Civil Law",
            "Cyber Law",
            "Intellectual Property",
            "International Law",
          ].map((spec) => (
            <div className="p-3 bg-gray-50 rounded-lg text-sm">
              {spec}
            </div>
          ))}
        </div>
      </div>

      {/* 🏫 COLLEGES */}
      <div>
        <h2 className="text-2xl font-semibold mb-6">Top Law Colleges</h2>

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

                <button className="mt-3 text-yellow-600 text-sm font-medium">
                  View Details →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 📝 EXAMS */}
      <div>
        <h2 className="text-2xl font-semibold mb-4">Law Entrance Exams</h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {["CLAT", "AILET", "LSAT", "SLAT"].map((exam) => (
            <div className="p-4 bg-gray-100 rounded-lg text-center font-medium hover:bg-gray-200 transition">
              {exam}
            </div>
          ))}
        </div>
      </div>

      {/* 🚀 CTA */}
      <div className="text-center">
        <Link to="/apply">
          <button className="px-8 py-3 bg-gradient-to-r from-yellow-500 to-amber-400 text-white rounded-full shadow-lg hover:scale-105 transition">
            Apply for Law ⚖️
          </button>
        </Link>
      </div>

    </div>
    <Footer />
    </>
  );
}

export default Law;