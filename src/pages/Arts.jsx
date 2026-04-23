import { Link } from "react-router-dom";
import Footer from "../components/Footer";

const colleges = [
  {
    name: "Delhi University (DU)",
    location: "Delhi",
    rating: "4.8",
    img: "/assets/colleges/du.jpg",
  },
  {
    name: "JNU",
    location: "Delhi",
    rating: "4.7",
    img: "/assets/colleges/jnu.jpg",
  },
  {
    name: "Banaras Hindu University",
    location: "Varanasi",
    rating: "4.6",
    img: "/assets/colleges/bhu.jpg",
  },
  {
    name: "Jamia Millia Islamia",
    location: "Delhi",
    rating: "4.6",
    img: "/assets/colleges/jamia.jpg",
  },
];

function Arts() {
  return (
    <>
    <div className="px-6 py-16 max-w-7xl mx-auto space-y-16">

      {/* 🔥 HERO */}
      <div className="bg-gradient-to-r from-pink-500 to-orange-400 text-white p-10 rounded-3xl shadow-lg">
        <h1 className="text-4xl md:text-5xl font-bold mb-3">
          Arts & Humanities 🎨
        </h1>
        <p className="text-lg opacity-90 mb-6">
          Explore creative and analytical careers in arts, literature, psychology, and social sciences.
        </p>

        <div className="flex gap-8 flex-wrap">
          <div>
            <h2 className="text-2xl font-bold">300+</h2>
            <p className="text-sm opacity-80">Arts Colleges</p>
          </div>
          <div>
            <h2 className="text-2xl font-bold">10+ Courses</h2>
            <p className="text-sm opacity-80">Programs</p>
          </div>
          <div>
            <h2 className="text-2xl font-bold">₹3L - ₹12L</h2>
            <p className="text-sm opacity-80">Avg Salary</p>
          </div>
        </div>
      </div>

      {/* 📘 ABOUT */}
      <div className="bg-white p-8 rounded-2xl shadow-sm">
        <h2 className="text-2xl font-semibold mb-3">What is Arts?</h2>
        <p className="text-gray-600 mb-6">
          Arts stream focuses on creativity, human behavior, culture, and society.
          It includes subjects like history, psychology, literature, political science,
          and fine arts.
        </p>

        {/* 🔥 Top Courses */}
        <h3 className="text-lg font-semibold text-pink-600 mb-3">
          🎯 Top Arts Courses
        </h3>

        <div className="flex flex-wrap gap-3 mb-6">
          {["BA", "MA", "Journalism", "Psychology", "Fine Arts", "Design"].map((course) => (
            <span className="px-4 py-2 bg-pink-100 text-pink-600 rounded-full font-medium">
              {course}
            </span>
          ))}
        </div>

        {/* 📘 Specializations */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 text-gray-600">
          {[
            "History",
            "Political Science",
            "Sociology",
            "Philosophy",
            "Psychology",
            "English Literature",
          ].map((spec) => (
            <div className="p-3 bg-gray-50 rounded-lg text-sm">
              {spec}
            </div>
          ))}
        </div>
      </div>

      {/* 🏫 COLLEGES */}
      <div>
        <h2 className="text-2xl font-semibold mb-6">Top Arts Colleges</h2>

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

                <button className="mt-3 text-pink-600 text-sm font-medium">
                  View Details →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 📝 CAREER OPTIONS */}
      <div>
        <h2 className="text-2xl font-semibold mb-4">Career Opportunities</h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            "Journalist",
            "Psychologist",
            "Content Writer",
            "Designer",
            "Teacher",
            "Civil Services",
          ].map((career) => (
            <div className="p-4 bg-gray-100 rounded-lg text-center font-medium hover:bg-gray-200 transition">
              {career}
            </div>
          ))}
        </div>
      </div>

      {/* 🚀 CTA */}
      <div className="text-center">
        <Link to="/apply">
          <button className="px-8 py-3 bg-gradient-to-r from-pink-500 to-orange-400 text-white rounded-full shadow-lg hover:scale-105 transition">
            Apply for Arts 🎨
          </button>
        </Link>
      </div>

    </div>
    <Footer />
    </>
  );
}

export default Arts;