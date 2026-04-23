import { Link } from "react-router-dom";
import Footer from "../components/Footer";

const colleges = [
  {
    name: "IIT Delhi",
    location: "Delhi",
    rating: "4.8",
    img: "https://images.unsplash.com/photo-1562774053-701939374585?w=800",
  },
  {
    name: "IIT Bombay",
    location: "Mumbai",
    rating: "4.9",
    img: "https://images.unsplash.com/photo-1581093588401-12b3f0b6d06b?w=800",
  },
  {
    name: "NIT Trichy",
    location: "Tamil Nadu",
    rating: "4.7",
    img: "https://images.unsplash.com/photo-1607237138185-eedd9c632b0b?w=800",
  },
  {
    name: "BITS Pilani",
    location: "Rajasthan",
    rating: "4.6",
    img: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800",
  },
  {
    name: "VIT Vellore",
    location: "Tamil Nadu",
    rating: "4.5",
    img: "https://images.unsplash.com/photo-1576495199011-eb94736d05d6?w=800",
  },
  {
    name: "Amity University",
    location: "Noida",
    rating: "4.3",
    img: "https://images.unsplash.com/photo-1596495578065-6e0763fa1178?w=800",
  },
];
function Engineering() {
  return (
    <>
    <div className="px-6 py-16 max-w-7xl mx-auto space-y-16">

      {/* 🔥 HERO */}
      <div className="bg-gradient-to-r from-blue-600 to-teal-400 text-white p-10 rounded-3xl shadow-lg">
        <h1 className="text-4xl md:text-5xl font-bold mb-3">
          Engineering Admissions 🎓
        </h1>
        <p className="text-lg opacity-90 mb-6">
          Explore top colleges, entrance exams, and career opportunities in engineering.
        </p>

        {/* Stats */}
        <div className="flex gap-8 flex-wrap">
          <div>
            <h2 className="text-2xl font-bold">500+</h2>
            <p className="text-sm opacity-80">Colleges</p>
          </div>
          <div>
            <h2 className="text-2xl font-bold">10+ Exams</h2>
            <p className="text-sm opacity-80">Entrance Tests</p>
          </div>
          <div>
            <h2 className="text-2xl font-bold">₹4L - ₹20L</h2>
            <p className="text-sm opacity-80">Avg Salary</p>
          </div>
        </div>
      </div>

      {/* 📘 ABOUT */}
      <div className="bg-white p-8 rounded-2xl shadow-sm">

  {/* Heading */}
  <h2 className="text-2xl font-semibold mb-3">What is Engineering?</h2>

  <p className="text-gray-600 leading-relaxed mb-6">
    Engineering is the application of science and mathematics to design,
    develop, and improve systems, structures, and technologies. It offers
    diverse fields like Computer Science, Mechanical, Civil, Electrical,
    and more.
  </p>

  {/* 🔥 Top Branches */}
  <div className="mb-6">
    <h3 className="text-lg font-semibold mb-3 text-blue-600">
      🚀 Top Engineering Branches
    </h3>

    <div className="flex flex-wrap gap-3">
      {[
        "Computer Science",
        "Mechanical",
        "Civil",
        "Electrical",
        "Electronics (ECE)",
      ].map((branch, i) => (
        <span
          key={i}
          className="px-4 py-2 bg-blue-100 text-blue-700 rounded-full font-medium"
        >
          {branch}
        </span>
      ))}
    </div>
  </div>

  {/* 📘 All Branches */}
  <div>
    <h3 className="text-lg font-semibold mb-3">
      📘 Other Engineering Branches
    </h3>

    <div className="grid grid-cols-2 md:grid-cols-3 gap-3 text-gray-600">
      {[
        "Information Technology",
        "Chemical Engineering",
        "Biotechnology",
        "Aerospace Engineering",
        "Automobile Engineering",
        "Environmental Engineering",
      ].map((branch, i) => (
        <div
          key={i}
          className="p-3 bg-gray-50 rounded-lg text-sm hover:bg-gray-100 transition"
        >
          {branch}
        </div>
      ))}
    </div>
  </div>

   </div>

      {/* 🎯 COURSES */}
      <div>
        <h2 className="text-2xl font-semibold mb-4">Top Courses</h2>

        <div className="flex flex-wrap gap-3">
          {["B.Tech", "M.Tech", "Diploma", "B.E", "PhD"].map((course) => (
            <span className="px-4 py-2 bg-blue-50 text-blue-600 rounded-full font-medium hover:bg-blue-100 transition">
              {course}
            </span>
          ))}
        </div>
      </div>

      {/* 🏫 COLLEGES */}
      <div>
        <h2 className="text-2xl font-semibold mb-6">Top Engineering Colleges</h2>

        <div className="grid md:grid-cols-3 gap-8">
          {colleges.map((college, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition cursor-pointer"
            >
              <img
                src={college.img}
                alt={college.name}
                className="w-full h-40 object-cover"
              />

              <div className="p-4">
                <h3 className="font-semibold text-lg">
                  {college.name}
                </h3>

                <p className="text-gray-500 text-sm">
                  📍 {college.location}
                </p>

                <p className="text-yellow-500 text-sm mt-1">
                  ⭐ {college.rating} Rating
                </p>

                <button className="mt-3 text-blue-600 text-sm font-medium">
                  View Details →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 📝 EXAMS */}
      <div>
        <h2 className="text-2xl font-semibold mb-4">Entrance Exams</h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {["JEE Main", "JEE Advanced", "BITSAT", "VITEEE", "SRMJEEE", "COMEDK"].map(
            (exam) => (
              <div className="p-4 bg-gray-100 rounded-lg text-center font-medium hover:bg-gray-200 transition">
                {exam}
              </div>
            )
          )}
        </div>
      </div>

      {/* 🚀 CTA */}
      <div className="text-center">
        <Link to="/apply">
          <button className="px-8 py-3 bg-gradient-to-r from-blue-600 to-teal-400 text-white rounded-full shadow-lg hover:scale-105 transition">
            Apply for Engineering 🚀
          </button>
        </Link>
      </div>
    
    </div>
<Footer />
</>
  );
}

export default Engineering;