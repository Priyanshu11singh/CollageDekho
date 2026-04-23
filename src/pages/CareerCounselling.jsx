import {
  PenLine,
  Building2,
  Globe,
  DollarSign,
  Users,
  GraduationCap,
} from "lucide-react";
import CTA from "../components/CTA";
import Stats from "../components/Stats";
import Footer from "../components/Footer";

const features = [
  {
    title: "Strong University Network",
    desc: "India has the second largest education system in the world with wide spectrum of options.",
    icon: <Building2 size={28} />,
  },
  {
    title: "Global Recognition",
    desc: "Professionals trained in Indian institutions are recognized globally by top companies.",
    icon: <Globe size={28} />,
  },
  {
    title: "Moderate Fee Structure",
    desc: "India offers quality education at a fraction of the cost compared to other countries.",
    icon: <DollarSign size={28} />,
  },
  {
    title: "Welcoming Environment",
    desc: "India welcomes students of all nationalities and diverse cultural backgrounds.",
    icon: <Users size={28} />,
  },
  {
    title: "World Centre for Education",
    desc: "India has been a global hub for knowledge and learning for centuries.",
    icon: <GraduationCap size={28} />,
  },
];

function CareerHero() {
  return (
    <>
      {/* 🔥 HERO SECTION */}
      <section className="bg-gradient-to-r from-blue-700 to-teal-500 text-white py-24 px-6 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 rounded-full text-sm mb-6">
          <PenLine size={16} />
          CAREER GUIDANCE
        </div>

        <h1 className="text-4xl md:text-6xl font-bold mb-4">
          Career Counselling
        </h1>

        <p className="text-blue-100 max-w-2xl mx-auto text-lg">
          Expert guidance to help you make the right career decisions and shape your future
        </p>
      </section>

      {/* 🔥 CONTENT CARD 1 */}
      <section className="py-16 px-6 bg-gray-50">
        <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg p-8 md:p-12">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            Reign your career with the best
          </h2>

          <div className="w-16 h-1 bg-gradient-to-r from-blue-600 to-teal-400 mb-6 rounded"></div>

          <p className="text-gray-600 leading-relaxed text-base md:text-lg">
            To reach a milestone, you need a great mentor. Never take advice from people who have never achieved what you dream of.
            Get <span className="text-blue-600 font-semibold">FREE Career Counselling in India</span> from experts who understand your journey and guide you towards success.
          </p>
        </div>
      </section>

      {/* 🔥 CONTENT CARD 2 */}
      <section className="py-16 px-6">
        <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg p-8 md:p-12">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            What You Sow, So You Reap
          </h2>

          <div className="w-16 h-1 bg-gradient-to-r from-blue-600 to-teal-400 mb-6 rounded"></div>

          <p className="text-gray-600 leading-relaxed text-base md:text-lg">
            Career counselling helps you understand your strengths, weaknesses, and interests.
            With expert guidance, you can choose the right career path that aligns with your goals and future opportunities.
          </p>
        </div>
      </section>

      {/* 🔥 CONTENT CARD 3 */}
      <section className="py-16 px-6 bg-gray-50">
        <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg p-8 md:p-12">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            The Go-Getter in Career Counselling
          </h2>

          <div className="w-16 h-1 bg-gradient-to-r from-blue-600 to-teal-400 mb-6 rounded"></div>

          <div className="space-y-4 text-gray-600 leading-relaxed text-base md:text-lg">
            <p>
              After the pandemic, students have become more serious about career decisions due to competition and uncertainty.
            </p>

            <p>
              Career counselling helps students discover their passion and choose the right path based on their abilities.
            </p>

            <p>
              Choosing the right career is one of the most important decisions in life, and proper guidance makes it easier.
            </p>

            <p>
              Our expert counsellors help you understand your strengths, interests, and best opportunities for a successful future.
            </p>
          </div>
        </div>
      </section>

      {/* 🔥 WHY INDIA SECTION */}
      <section className="relative py-28 px-6 overflow-hidden">

        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-r from-blue-700 via-blue-600 to-teal-500"></div>

        {/* Blur Effects */}
        <div className="absolute top-[-100px] left-[-100px] w-[300px] h-[300px] bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-[-100px] right-[-100px] w-[300px] h-[300px] bg-white/10 rounded-full blur-3xl"></div>

        <div className="relative z-10 max-w-7xl mx-auto text-center text-white">

          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Why Choose India for Education?
          </h2>

          <p className="text-blue-100 mb-16">
            Discover the advantages of studying in India
          </p>

          {/* Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">

            {features.map((item, index) => (
              <div
                key={index}
                className="bg-white/10 backdrop-blur-lg border border-white/20 
                rounded-2xl p-6 text-center transition duration-300 
                hover:scale-105 hover:bg-white/20 hover:shadow-2xl"
              >
                <div className="w-14 h-14 mx-auto mb-4 flex items-center justify-center 
                  bg-white/20 rounded-full">
                  {item.icon}
                </div>

                <h3 className="font-semibold text-lg mb-2">
                  {item.title}
                </h3>

                <p className="text-sm text-blue-100">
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

export default CareerHero;