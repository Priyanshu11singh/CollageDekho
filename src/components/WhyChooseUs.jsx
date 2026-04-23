import { motion } from "framer-motion";
import { Users, ShieldCheck, Headphones, Target } from "lucide-react";

const features = [
  {
    title: "Free Counselling",
    icon: <Users size={20} />,
  },
  {
    title: "Verified Colleges",
    icon: <ShieldCheck size={20} />,
  },
  {
    title: "24/7 Support",
    icon: <Headphones size={20} />,
  },
  {
    title: "Personalized Guidance",
    icon: <Target size={20} />,
  },
];

function WhyChooseUs() {
  return (
    <section className="py-10 px-6 bg-gradient-to-r from-blue-600 to-teal-400">

      <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-6 text-white">

        {features.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="flex items-center gap-3 text-sm md:text-base font-medium 
            hover:scale-105 transition cursor-pointer"
          >

            {/* Icon */}
            <div className="w-9 h-9 flex items-center justify-center 
              bg-white/20 rounded-full backdrop-blur-md">
              {item.icon}
            </div>

            {/* Text */}
            <span>{item.title}</span>

          </motion.div>
        ))}

      </div>

    </section>
  );
}

export default WhyChooseUs;