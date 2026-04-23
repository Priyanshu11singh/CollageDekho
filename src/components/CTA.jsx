import { motion } from "framer-motion";
import { GraduationCap, Phone } from "lucide-react";
import { Link } from "react-router-dom";

function CTA() {
  return (
    <section className="py-28 px-6 relative overflow-hidden">

      {/* 🔥 Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-700 via-blue-600 to-teal-500"></div>

      {/* 🔥 Glow Effect */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-teal-400 opacity-20 blur-3xl"></div>

      {/* 🔥 Content */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 text-center max-w-3xl mx-auto text-white"
      >

        {/* Icon */}
        <div className="w-16 h-16 mx-auto mb-6 flex items-center justify-center 
          bg-white/20 backdrop-blur-md rounded-xl shadow-lg">
          <GraduationCap size={28} />
        </div>

        {/* Heading */}
        <h2 className="text-3xl md:text-5xl font-bold mb-4">
          Ready to Transform Your Future?
        </h2>

        {/* Description */}
        <p className="text-blue-100 mb-10 text-lg leading-relaxed">
          Join thousands of successful students who’ve achieved their dreams with AdmissionLelo.
          Get expert guidance, personalized recommendations, and hassle-free admission support.
        </p>

        {/* Buttons */}
        <div className="flex justify-center gap-4 flex-wrap">

          {/* Primary */}
          <Link to="/apply">
            <button className="flex items-center gap-2 px-8 py-3 bg-white text-blue-700 font-medium rounded-full shadow-lg hover:scale-105 transition">
              <GraduationCap size={18} />
              Get Started Now
            </button>
          </Link>

          {/* Secondary */}
          <button className="flex items-center gap-2 px-8 py-3 border border-white text-white rounded-full hover:bg-white hover:text-blue-700 transition">
            <Phone size={18} />
            Schedule Counselling
          </button>

        </div>

      </motion.div>
    </section>
  );
}

export default CTA;