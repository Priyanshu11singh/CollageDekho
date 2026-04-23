import { Award } from "lucide-react";
import { Link } from "react-router-dom";
import Stats from "../components/Stats";
import CTA from "../components/CTA";
import Footer from "../components/Footer";

const specialities = [
  {
    icon: "🎯",
    iconBg: "bg-blue-50",
    title: "Personalised counselling",
    desc: "One-on-one sessions tailored to each student's strengths, goals, and background.",
  },
  {
    icon: "🆓",
    iconBg: "bg-green-50",
    title: "100% free guidance",
    desc: "No hidden charges. Our career counselling is completely free for UG and PG aspirants.",
  },
  {
    icon: "📚",
    iconBg: "bg-amber-50",
    title: "Updated college database",
    desc: "Curated, up-to-date information on colleges, entrance exams, and cut-offs across India.",
  },
  {
    icon: "🤝",
    iconBg: "bg-pink-50",
    title: "End-to-end admission support",
    desc: "From shortlisting colleges to form submission — we guide you through every step.",
  },
];

const areaOfWork = [
  {
    color: "border-blue-500",
    title: "Stream selection",
    desc: "Helping students after Class 10 choose between Science, Commerce, and Arts based on aptitude and interest.",
  },
  {
    color: "border-teal-500",
    title: "UG admissions",
    desc: "Guidance on engineering, medicine, law, design, and liberal arts programs across top universities in India.",
  },
  {
    color: "border-amber-500",
    title: "PG & specialisation",
    desc: "Support for MBA, M.Tech, M.Sc, and other postgraduate programs including entrance exam preparation roadmaps.",
  },
  {
    color: "border-pink-600",
    title: "Career exploration",
    desc: "Aptitude assessments and interest mapping to identify career paths students may not have considered yet.",
  },
];

function AboutUs() {
  return (
    <>
      {/* 🔥 HERO SECTION */}
      <section className="relative py-24 px-6 text-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-700 via-blue-600 to-teal-500"></div>
        <div className="absolute inset-0 opacity-20">
          <div className="absolute w-[120%] h-[400px] bg-white/20 rounded-[50%] top-[30%] left-[-10%] blur-2xl"></div>
          <div className="absolute w-[120%] h-[400px] bg-white/10 rounded-[50%] top-[50%] left-[0%] blur-3xl"></div>
        </div>
        <div className="relative z-10 max-w-4xl mx-auto text-white">
          <div className="flex justify-center items-center gap-2 mb-3 text-base opacity-90">
            <Award size={18} />
            <span>About Us</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold mb-5">
            Your Free Career Guide
          </h1>
          <p className="text-xl md:text-2xl text-blue-100">
            We help students choose the right career path with expert
            counselling, personalized college recommendations, and complete
            admission support.
          </p>
          <div className="mt-8 flex justify-center gap-4 flex-wrap">
            <Link to="/apply">
              <button className="px-8 py-3 bg-white text-blue-700 rounded-full font-semibold text-base shadow-lg hover:scale-105 transition">
                Get Started
              </button>
            </Link>
            <button className="px-8 py-3 border border-white text-white rounded-full text-base font-medium hover:bg-white hover:text-blue-700 transition">
              Learn More
            </button>
          </div>
        </div>
      </section>

      {/* 🔥 CONTENT SECTION */}
      <section className="py-16 px-6 bg-gradient-to-b from-blue-50 to-white">
        <div className="max-w-4xl mx-auto bg-white/80 backdrop-blur-md p-8 rounded-3xl shadow-lg">
          <h2 className="text-2xl md:text-3xl font-semibold mb-5">
            Your Free Career Guide
          </h2>
          <div className="bg-blue-100 border-l-4 border-blue-600 p-5 rounded-xl mb-6">
            <p className="italic text-gray-700 text-xl leading-relaxed">
              "Education is the most powerful weapon which you can use to change
              the world."
            </p>
          </div>
          <div className="space-y-4 text-gray-700 text-lg leading-relaxed">
            <p>
              Inspired by this belief, we are committed to helping students
              achieve their academic dreams through expert guidance and
              personalized counselling.
            </p>
            <p>
              Choosing the right college or stream is not always easy. Every
              student has unique goals and challenges, which is why we provide
              tailored guidance instead of generic advice.
            </p>
            <p>
              Our experienced counsellors understand student aspirations and
              match them with the best colleges and courses across India.
            </p>
            <p>
              We offer{" "}
              <span className="font-semibold text-blue-600">
                free career counselling
              </span>{" "}
              for both UG and PG programs, simplifying the entire admission
              process.
            </p>
            <p>
              With updated information on colleges, entrance exams, and career
              opportunities, we help students make confident decisions.
            </p>
            <p>
              Our goal is to provide honest, transparent, and student-focused
              guidance so every student can achieve their dream career.
            </p>
          </div>
        </div>
      </section>

      {/* 🔥 OUR SPECIALITY SECTION */}
      <section className="py-14 px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <span className="inline-block text-sm font-medium bg-blue-100 text-blue-700 px-4 py-1.5 rounded-full mb-3">
            Our Speciality
          </span>
          <h2 className="text-2xl md:text-3xl font-semibold mb-1">
            What sets us apart
          </h2>
          <p className="text-gray-500 text-lg mb-8">
            Trusted by thousands of students across India for honest,
            personalised career guidance.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {specialities.map((item, i) => (
              <div
                key={i}
                className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm hover:shadow-md transition flex flex-col gap-3"
              >
                <div
                  className={`w-11 h-11 ${item.iconBg} rounded-xl flex items-center justify-center text-2xl`}
                >
                  {item.icon}
                </div>
                <h3 className="font-semibold text-gray-800 text-base leading-snug">
                  {item.title}
                </h3>
                <p className="text-base text-gray-500 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 🔥 AREA OF WORK SECTION */}
      <section className="py-14 px-6 bg-blue-50">
        <div className="max-w-5xl mx-auto">
          <span className="inline-block text-sm font-medium bg-green-100 text-green-700 px-4 py-1.5 rounded-full mb-3">
            Area of Work
          </span>
          <h2 className="text-2xl md:text-3xl font-semibold mb-1">
            Where we operate in the career counselling world
          </h2>
          <p className="text-gray-500 text-lg mb-8">
            Our expertise spans the key decision points every student faces on
            their academic journey.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {areaOfWork.map((item, i) => (
              <div
                key={i}
                className={`bg-white border-l-4 ${item.color} rounded-r-2xl p-5 shadow-sm hover:shadow-md transition`}
              >
                <h3 className="font-semibold text-gray-800 text-base mb-1.5">
                  {item.title}
                </h3>
                <p className="text-base text-gray-500 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
        
      </section>
      <Stats />
      <CTA />
      <Footer />
    </>
  );
}

export default AboutUs;