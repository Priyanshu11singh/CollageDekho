import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const testimonials = [
  {
    name: "Rahul Sharma",
    course: "B.Tech - CSE",
    review:
      "I got into my dream college without any stress. The counselling was amazing!",
    img: "https://i.pravatar.cc/100?img=1",
  },
  {
    name: "Priya Singh",
    course: "MBA",
    review:
      "The expert guidance made everything clear. Highly recommended!",
    img: "https://i.pravatar.cc/100?img=2",
  },
  {
    name: "Aman Verma",
    course: "BBA",
    review:
      "Super smooth admission process from start to finish.",
    img: "https://i.pravatar.cc/100?img=3",
  },
];

function Testimonials() {
  const [index, setIndex] = useState(0);

  // 🔥 Auto Slide
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % testimonials.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const next = () => {
    setIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prev = () => {
    setIndex((prev) =>
      prev === 0 ? testimonials.length - 1 : prev - 1
    );
  };

  return (
    <section className="py-28 px-6 bg-gradient-to-b from-blue-50 to-white">

      {/* Heading */}
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-bold">
          What Students Say
        </h2>
        <p className="text-gray-600 mt-4">
          Real experiences from students who achieved their dreams.
        </p>
      </div>

      {/* Slider */}
      <div className="max-w-3xl mx-auto relative">

        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.5 }}
            className="bg-white/80 backdrop-blur-md p-8 rounded-2xl 
            shadow-lg text-center"
          >

            {/* Stars */}
            <div className="text-yellow-500 mb-4 text-lg">
              ⭐⭐⭐⭐⭐
            </div>

            {/* Review */}
            <p className="text-gray-600 mb-6 text-lg">
              “{testimonials[index].review}”
            </p>

            {/* User */}
            <div className="flex flex-col items-center">
              <img
                src={testimonials[index].img}
                alt=""
                className="w-14 h-14 rounded-full mb-2"
              />
              <h4 className="font-semibold">
                {testimonials[index].name}
              </h4>
              <p className="text-gray-500 text-sm">
                {testimonials[index].course}
              </p>
            </div>

          </motion.div>
        </AnimatePresence>

        {/* 🔥 Arrows */}
        <button
          onClick={prev}
          className="absolute left-[-50px] top-1/2 -translate-y-1/2 bg-white shadow p-2 rounded-full"
        >
          ◀
        </button>

        <button
          onClick={next}
          className="absolute right-[-50px] top-1/2 -translate-y-1/2 bg-white shadow p-2 rounded-full"
        >
          ▶
        </button>

      </div>

      {/* 🔥 Dots */}
      <div className="flex justify-center mt-8 gap-2">
        {testimonials.map((_, i) => (
          <div
            key={i}
            onClick={() => setIndex(i)}
            className={`w-3 h-3 rounded-full cursor-pointer ${
              i === index ? "bg-blue-600" : "bg-gray-300"
            }`}
          ></div>
        ))}
      </div>

    </section>
  );
}

export default Testimonials;