import { motion } from "framer-motion";
import { User, Lightbulb, Building2, CheckCircle } from "lucide-react";

const steps = [
  {
    title: "Register Yourself",
    desc: "Fill out a simple form with your academic details and preferences.",
    icon: <User size={28} />,
  },
  {
    title: "Expert Counselling",
    desc: "Get personalized guidance from our experienced counselors.",
    icon: <Lightbulb size={28} />,
  },
  {
    title: "College Selection",
    desc: "Choose from our curated list of top colleges matching your profile.",
    icon: <Building2 size={28} />,
  },
  {
    title: "Secure Admission",
    desc: "We handle the process and ensure smooth admission.",
    icon: <CheckCircle size={28} />,
  },
];

function HowItWorks() {
  return (
    <section className="py-24 px-6 text-center relative">

      {/* 🔥 Heading Animation */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <p className="text-sm text-blue-600 font-medium mb-2">
          SIMPLE PROCESS
        </p>

        <h2 className="text-3xl md:text-5xl font-bold mb-4">
          How It Works
        </h2>

        <p className="text-gray-600 max-w-2xl mx-auto mb-16">
          Getting admission to your dream college has never been easier.
          Follow our simple 4-step process.
        </p>
      </motion.div>

      {/* 🔥 Timeline Line */}
      <div className="hidden md:block absolute top-[60%] left-0 w-full h-[2px] bg-gradient-to-r from-blue-200 to-teal-200"></div>

      {/* 🔥 Steps */}
      <div className="grid md:grid-cols-4 gap-10 max-w-6xl mx-auto relative">

        {steps.map((step, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2, duration: 0.6 }}
            className="relative group"
          >

            {/* Step Number */}
            <div className="absolute -top-5 left-1/2 -translate-x-1/2 
              bg-gradient-to-r from-blue-600 to-teal-400 text-white 
              w-12 h-12 flex items-center justify-center rounded-full 
              font-bold shadow-lg group-hover:scale-110 transition">
              {index + 1}
            </div>

            {/* Card */}
            <div className="bg-white p-6 rounded-2xl shadow-md 
              group-hover:shadow-2xl group-hover:-translate-y-3 transition duration-300">

              {/* Icon with glow */}
              <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center 
                bg-gradient-to-r from-blue-100 to-teal-100 text-blue-600 
                rounded-xl shadow-inner group-hover:scale-110 transition">
                {step.icon}
              </div>

              {/* Title */}
              <h3 className="font-semibold text-lg mb-2">
                {step.title}
              </h3>

              {/* Description */}
              <p className="text-gray-500 text-sm">
                {step.desc}
              </p>
            </div>

          </motion.div>
        ))}

      </div>
    </section>
  );
}

export default HowItWorks;