import { useState } from "react";
import { motion } from "framer-motion";
import {
  MapPin,
  Star,
  ArrowRight,
  TrendingUp,
  Users,
  BookOpen,
} from "lucide-react";

const colleges = [
  {
    name: "Amity University",
    location: "Noida, UP",
    rating: "4.3",
    tag: "Top Private",
    category: "Management",
    tagColor: "from-violet-500 to-purple-600",
    students: "85,000+",
    courses: "200+",
    img: "/assets/colleges/amity.jpg",
  },
  {
    name: "VIT Vellore",
    location: "Tamil Nadu",
    rating: "4.5",
    tag: "Top Engineering",
    category: "Engineering",
    tagColor: "from-blue-500 to-indigo-600",
    students: "60,000+",
    courses: "150+",
    img: "/assets/colleges/vit.jpg",
  },
  {
    name: "SRM University",
    location: "Chennai",
    rating: "4.4",
    tag: "Top Private",
    category: "Engineering",
    tagColor: "from-teal-500 to-cyan-600",
    students: "52,000+",
    courses: "180+",
    img: "/assets/colleges/srm.jpg",
  },
  {
    name: "Manipal University",
    location: "Karnataka",
    rating: "4.6",
    tag: "Top Campus",
    category: "Management",
    tagColor: "from-orange-500 to-amber-600",
    students: "28,000+",
    courses: "300+",
    img: "/assets/colleges/manipal.jpg",
  },
  {
    name: "Uttaranchal University",
    location: "Dehradun",
    rating: "4.2",
    tag: "Top Uttarakhand",
    category: "Engineering",
    tagColor: "from-green-500 to-emerald-600",
    students: "15,000+",
    courses: "100+",
    img: "/assets/colleges/uttaranchal.jpg",
  },
  {
    name: "RIT Roorkee",
    location: "Roorkee",
    rating: "4.0",
    tag: "Engineering",
    category: "Engineering",
    tagColor: "from-blue-500 to-indigo-600",
    students: "8,000+",
    courses: "40+",
    img: "/assets/colleges/rit.jpg",
  },
  {
    name: "Tula's Institute",
    location: "Dehradun",
    rating: "4.0",
    tag: "Engineering",
    category: "Engineering",
    tagColor: "from-pink-500 to-rose-600",
    students: "6,000+",
    courses: "35+",
    img: "/assets/colleges/tulas.jpg",
  },
  {
    name: "Graphic Era University",
    location: "Dehradun",
    rating: "4.3",
    tag: "Top Uttarakhand",
    category: "Engineering",
    tagColor: "from-green-500 to-emerald-600",
    students: "20,000+",
    courses: "120+",
    img: "/assets/colleges/graphic-era.jpg",
  },
  {
  name: "AIIMS Delhi",
  location: "Delhi",
  rating: "4.9",
  tag: "Top Medical",
  category: "Medical",
  tagColor: "from-red-500 to-pink-600",
  students: "3,000+",
  courses: "50+",
  img: "/assets/colleges/aiims.jpg",
},
{
  name: "CMC Vellore",
  location: "Tamil Nadu",
  rating: "4.8",
  tag: "Top Medical",
  category: "Medical",
  tagColor: "from-red-500 to-pink-600",
  students: "2,500+",
  courses: "40+",
  img: "/assets/colleges/cmc.jpg",
},
{
  name: "KMC Manipal",
  location: "Karnataka",
  rating: "4.7",
  tag: "Medical",
  category: "Medical",
  tagColor: "from-red-500 to-pink-600",
  students: "4,000+",
  courses: "60+",
  img: "/assets/colleges/kmc.jpg",
},
{
  name: "NLU Delhi",
  location: "Delhi",
  rating: "4.8",
  tag: "Top Law",
  category: "Law",
  tagColor: "from-indigo-500 to-blue-600",
  students: "1,200+",
  courses: "20+",
  img: "/assets/colleges/nlu.jpg",
},
{
  name: "NLSIU Bangalore",
  location: "Bangalore",
  rating: "4.9",
  tag: "Top Law",
  category: "Law",
  tagColor: "from-indigo-500 to-blue-600",
  students: "1,000+",
  courses: "15+",
  img: "/assets/colleges/nlsiu.jpg",
},
{
  name: "Symbiosis Law School",
  location: "Pune",
  rating: "4.7",
  tag: "Law",
  category: "Law",
  tagColor: "from-indigo-500 to-blue-600",
  students: "2,000+",
  courses: "25+",
  img: "/assets/colleges/symbiosis.jpg",
},
];

const filters = ["All", "Engineering", "Management", "Medical", "Law"];

function FeaturedInstitutions() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredColleges =
    activeFilter === "All"
      ? colleges
      : colleges.filter(
          (college) => college.category === activeFilter
        );

  return (
    <section id="colleges" className="py-24 px-6 bg-white relative overflow-hidden">

      <div className="max-w-7xl mx-auto">

        {/* 🔥 Header */}
        <div className="flex flex-col md:flex-row justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 rounded-full mb-4">
              <TrendingUp className="w-4 h-4 text-blue-600" />
              <span className="text-blue-600 text-xs">Handpicked for you</span>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold">
              Featured <span className="text-blue-600">Institutions</span>
            </h2>

            <p className="text-gray-500 mt-3">
              Explore top-ranked colleges trusted by students
            </p>
          </div>

          <button className="text-blue-600 flex items-center gap-2">
            View all colleges <ArrowRight size={16} />
          </button>
        </div>

        {/* 🔥 FILTER BUTTONS */}
        <div className="flex gap-3 flex-wrap mb-10">
          {filters.map((filter, i) => (
            <button
              key={i}
              onClick={() => setActiveFilter(filter)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition ${
                activeFilter === filter
                  ? "bg-blue-600 text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-blue-50 hover:text-blue-600"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* 🔥 CARDS */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredColleges.map((college, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="bg-white rounded-2xl overflow-hidden shadow hover:shadow-xl transition cursor-pointer"
            >
              {/* Image */}
              <div className="relative h-44">
                <img
                  src={college.img}
                  alt={college.name}
                  className="w-full h-full object-cover"
                />

                <span
                  className={`absolute top-3 left-3 bg-gradient-to-r ${college.tagColor} text-white text-xs px-3 py-1 rounded-full`}
                >
                  {college.tag}
                </span>

                <div className="absolute top-3 right-3 bg-white px-2 py-1 rounded-full text-xs flex items-center gap-1">
                  <Star size={12} /> {college.rating}
                </div>
              </div>

              {/* Content */}
              <div className="p-4">
                <h3 className="font-semibold">{college.name}</h3>

                <p className="text-gray-500 text-sm flex items-center gap-1">
                  <MapPin size={14} /> {college.location}
                </p>

                <div className="flex justify-between mt-4 text-xs text-gray-500">
                  <span>👨‍🎓 {college.students}</span>
                  <span>📚 {college.courses}</span>
                </div>

                <div className="flex gap-2 mt-4">
                  <button className="flex-1 border text-blue-600 py-2 rounded-lg text-sm">
                    View
                  </button>
                  <button
                    className={`flex-1 text-white py-2 rounded-lg text-sm bg-gradient-to-r ${college.tagColor}`}
                  >
                    Apply
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default FeaturedInstitutions;