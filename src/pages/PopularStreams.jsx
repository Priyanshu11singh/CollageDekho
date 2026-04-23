import { useNavigate } from "react-router-dom";
import { GraduationCap, Stethoscope, Briefcase, Scale, BookOpen, Palette } from "lucide-react";

const streams = [
  { name: "Engineering", desc: "B.Tech, M.Tech, Diploma", icon: <GraduationCap />, color: "from-blue-500 to-cyan-400" },
  { name: "Medical", desc: "MBBS, BDS, Nursing", icon: <Stethoscope />, color: "from-red-500 to-pink-400" },
  { name: "Management", desc: "BBA, MBA, PGDM", icon: <Briefcase />, color: "from-purple-500 to-indigo-400" },
  { name: "Law", desc: "LLB, LLM", icon: <Scale />, color: "from-yellow-500 to-orange-400" },
  { name: "Commerce", desc: "B.Com, M.Com", icon: <BookOpen />, color: "from-green-500 to-emerald-400" },
  { name: "Arts", desc: "BA, MA", icon: <Palette />, color: "from-pink-500 to-rose-400" },
];

function PopularStreams() {
  const navigate = useNavigate();

  return (
    <div id="streams" className="py-24 px-6 bg-gray-50">

      {/* 🔥 Heading */}
      <div className="text-center mb-14">
        <h1 className="text-3xl md:text-5xl font-bold">
          Explore Popular <span className="text-blue-600">Streams</span>
        </h1>
        <p className="text-gray-500 mt-3">
          Choose your career path and discover the best courses & colleges
        </p>
      </div>

      {/* 🚀 Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 max-w-6xl mx-auto">

        {streams.map((stream, index) => (
          <div
            key={index}
            onClick={() => navigate(`/stream/${stream.name}`)}
            className="group relative p-6 rounded-2xl border bg-white shadow-sm hover:shadow-xl cursor-pointer transition duration-300 hover:-translate-y-2 overflow-hidden"
          >

            {/* ✨ Gradient Hover Effect */}
            <div className={`absolute inset-0 opacity-0 group-hover:opacity-10 bg-gradient-to-r ${stream.color} transition`} />

            {/* 🎯 Icon */}
            <div className={`w-12 h-12 flex items-center justify-center rounded-lg text-white mb-4 bg-gradient-to-r ${stream.color}`}>
              {stream.icon}
            </div>

            {/* Title */}
            <h2 className="text-xl font-semibold mb-2 group-hover:text-blue-600 transition">
              {stream.name}
            </h2>

            {/* Description */}
            <p className="text-gray-500 text-sm">
              {stream.desc}
            </p>

            {/* Button */}
            <button className="mt-4 text-sm font-medium text-blue-600 flex items-center gap-1 group-hover:gap-2 transition">
              Explore →
            </button>

          </div>
        ))}

      </div>
    </div>
  );
}

export default PopularStreams;