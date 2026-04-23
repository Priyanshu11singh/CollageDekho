import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="relative text-center py-28 px-6 overflow-hidden">

      {/* Gradient Glow */}
      <div className="absolute top-[-100px] left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-gradient-to-r from-blue-500 to-teal-400 blur-3xl opacity-20"></div>

      <div className="relative z-10 max-w-5xl mx-auto">

        {/* 🔥 Trust Badge */}
        <span className="inline-block mb-4 px-4 py-1 text-sm rounded-full bg-blue-100 text-blue-600 font-medium">
          ⭐ India’s Trusted Admission Counselling Platform
        </span>

        {/* Heading */}
        <h1 className="text-4xl md:text-6xl font-bold leading-tight">
          Get Admission in Your{" "}
          <span className="bg-gradient-to-r from-blue-600 via-purple-500 to-teal-400 bg-clip-text text-transparent">
            Dream College
          </span>
        </h1>

        {/* Subheading */}
        <p className="text-gray-600 mt-6 text-lg max-w-2xl mx-auto">
          We help students choose the right career path with expert counselling,
          personalized college recommendations, and complete admission support.
        </p>

        {/* ✅ Student Avatars (Trust Boost) */}
        <div className="flex justify-center items-center gap-3 mt-6">
          <div className="flex -space-x-3">
            <img src="https://i.pravatar.cc/40?img=1" className="w-10 h-10 rounded-full border-2 border-white" />
            <img src="https://i.pravatar.cc/40?img=2" className="w-10 h-10 rounded-full border-2 border-white" />
            <img src="https://i.pravatar.cc/40?img=3" className="w-10 h-10 rounded-full border-2 border-white" />
          </div>
          <p className="text-sm text-gray-500">
            Trusted by <span className="font-semibold text-black">10,000+ students</span>
          </p>
        </div>

        {/* Buttons */}
        <div className="flex justify-center gap-4 mt-8 flex-wrap">

          <Link to="/apply">
            <button className="px-7 py-3 rounded-full bg-gradient-to-r from-blue-600 to-teal-400 text-white font-medium shadow-lg hover:scale-105 transition">
              Apply Now 🚀
            </button>
          </Link>

          <button className="px-7 py-3 rounded-full border border-gray-300 text-gray-700 font-medium hover:bg-gray-100 transition">
            Book Free Counselling
          </button>

        </div>

        {/* 📊 Stats */}
        <div className="flex justify-center gap-10 mt-12 text-center flex-wrap">
          <div>
            <h2 className="text-2xl font-bold text-blue-600">10K+</h2>
            <p className="text-gray-500 text-sm">Students Guided</p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-blue-600">500+</h2>
            <p className="text-gray-500 text-sm">Partner Colleges</p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-blue-600">95%</h2>
            <p className="text-gray-500 text-sm">Success Rate</p>
          </div>
        </div>

        {/* 🔥 Why Choose Us */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-12 max-w-4xl mx-auto">

  <div className="p-4 rounded-xl border bg-white shadow-sm hover:shadow-md transition">
    <h3 className="font-semibold text-blue-600 mb-1">🎯 Free Expert Counselling</h3>
    <p className="text-sm text-gray-500">
      Get guidance from experienced career counsellors.
    </p>
  </div>

  <div className="p-4 rounded-xl border bg-white shadow-sm hover:shadow-md transition">
    <h3 className="font-semibold text-green-600 mb-1">🏫 Verified Colleges</h3>
    <p className="text-sm text-gray-500">
      We connect you with trusted and approved institutions.
    </p>
  </div>

  <div className="p-4 rounded-xl border bg-white shadow-sm hover:shadow-md transition">
    <h3 className="font-semibold text-purple-600 mb-1">🚀 Full Admission Support</h3>
    <p className="text-sm text-gray-500">
      From application to admission — we help at every step.
    </p>
  </div>

</div>
      </div>
    </section>
  );
}

export default Hero;