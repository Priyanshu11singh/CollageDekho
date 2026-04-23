import { motion } from "framer-motion";
import { Building2, GraduationCap, Users, MapPin } from "lucide-react";

const stats = [
  {
    number: "500+",
    label: "Partner Colleges",
    icon: <Building2 size={28} />,
  },
  {
    number: "50,000+",
    label: "Successful Admissions",
    icon: <GraduationCap size={28} />,
  },
  {
    number: "100+",
    label: "Expert Counselors",
    icon: <Users size={28} />,
  },
  {
    number: "150+",
    label: "Cities Covered",
    icon: <MapPin size={28} />,
  },
];

function Stats() {
  return (
    <section className="py-24 px-6">

      {/* 🔥 Container */}
      <div className="grid md:grid-cols-4 gap-8 max-w-6xl mx-auto">

        {stats.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2 }}
            className="group bg-white/80 backdrop-blur-md p-8 rounded-2xl 
            shadow-sm hover:shadow-2xl transition duration-300 
            hover:-translate-y-2 text-center"
          >

            {/* 🔥 Icon */}
            <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center 
              bg-gradient-to-r from-blue-600 to-teal-400 text-white 
              rounded-full shadow-md group-hover:scale-110 transition">
              {item.icon}
            </div>

            {/* 🔥 Number */}
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              {item.number}
            </h2>

            {/* 🔥 Label */}
            <p className="text-gray-500 mt-2 text-sm">
              {item.label}
            </p>

          </motion.div>
        ))}

      </div>

    </section>
  );
}

export default Stats;