import { NavLink, Link } from "react-router-dom";
import { Search } from "lucide-react";
import { useState, useEffect } from "react";

function Navbar() {
  const [active, setActive] = useState("");

  // 🔥 Detect scroll position
  useEffect(() => {
    const handleScroll = () => {
      const streams = document.getElementById("streams");
      const colleges = document.getElementById("colleges");

      if (!streams || !colleges) return;

      const scrollY = window.scrollY;

      if (scrollY >= colleges.offsetTop - 150) {
        setActive("colleges");
      } else if (scrollY >= streams.offsetTop - 150) {
        setActive("streams");
      } else {
        setActive("");
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-md bg-white/80 px-10 py-4 flex justify-between items-center shadow-sm">

      {/* Logo */}
      <Link to="/">
        <h1 className="text-2xl font-bold text-gray-800">
          Admission<span className="text-blue-600">Lelo</span>
        </h1>
      </Link>

      {/* Menu */}
      <div className="hidden md:flex gap-8 font-medium items-center">
        {/* 🔥 Top Courses */}
        <button
          onClick={() =>
            document
              .getElementById("streams")
              ?.scrollIntoView({ behavior: "smooth" })
          }
          className={`${
            active === "streams"
              ? "text-blue-600 font-semibold"
              : "text-gray-600"
          } hover:text-blue-600 transition`}
        >
          Top Courses
        </button>

        {/* 🔥 Top College */}
        <button
          onClick={() =>
            document
              .getElementById("colleges")
              ?.scrollIntoView({ behavior: "smooth" })
          }
          className={`${
            active === "colleges"
              ? "text-blue-600 font-semibold"
              : "text-gray-600"
          } hover:text-blue-600 transition`}
        >
          Top College
        </button>
        
        <NavLink
          to="/career-counselling"
          className={({ isActive }) =>
            isActive ? "text-blue-600 font-semibold" : "text-gray-600"
          }
        >
         Career Counselling
        </NavLink>

        {/* About */}
        <NavLink
          to="/about-us"
          className={({ isActive }) =>
            isActive ? "text-blue-600 font-semibold" : "text-gray-600"
          }
        >
          About Us
        </NavLink>

      </div>

      {/* Right */}
      <div className="flex items-center gap-4">

        <div className="p-2 bg-gray-100 rounded-full cursor-pointer">
          <Search size={18} />
        </div>

        <Link to="/apply">
          <button className="bg-gradient-to-r from-blue-600 to-teal-400 text-white px-5 py-2 rounded-full shadow hover:scale-105 transition">
            Apply Now
          </button>
        </Link>

      </div>
    </nav>
  );
}

export default Navbar;