import { Link } from "react-router-dom";
import { Phone, Mail, MapPin } from "lucide-react";

function Footer() {
  return (
    <footer className="bg-gradient-to-r from-blue-900 to-blue-800 text-white pt-16 pb-8 px-6">

      <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-10">

        {/* 🔥 Logo + About */}
        <div>
          <h2 className="text-2xl font-bold mb-4">
            <span className="text-teal-400"></span>
          </h2>

          <p className="text-blue-200 text-sm leading-relaxed">
            We help students find the best colleges and guide them through
            the complete admission process with expert counselling.
          </p>
        </div>

        {/* 🔥 Quick Links */}
        <div>
          <h3 className="font-semibold mb-4">Quick Links</h3>

          <ul className="space-y-2 text-blue-200 text-sm">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/streams">Top Courses</Link></li>
            <li><Link to="/streams">Top Collage</Link></li>
            <li><Link to="/apply">Apply Now</Link></li>
            <li><Link to="/about">About Us</Link></li>
          </ul>
        </div>

        {/* 🔥 Streams */}
        <div>
          <h3 className="font-semibold mb-4">Top Streams</h3>

          <ul className="space-y-2 text-blue-200 text-sm">
            <li><Link to="/stream/engineering">Engineering</Link></li>
            <li><Link to="/stream/medical">Medical</Link></li>
            <li><Link to="/stream/management">Management</Link></li>
            <li><Link to="/stream/law">Law</Link></li>
            <li><Link to="/stream/commerce">Commerce</Link></li>
          </ul>
        </div>

        {/* 🔥 Contact */}
        <div>
          <h3 className="font-semibold mb-4">Contact</h3>

          <ul className="space-y-3 text-blue-200 text-sm">

            <li className="flex items-center gap-2">
              <Phone size={16} /> +91 9212271699
            </li>

            <li className="flex items-center gap-2">
              <Mail size={16} /> 
            </li>

            <li className="flex items-center gap-2">
              <MapPin size={16} /> Muzaffarpur Bihar, India
            </li>

          </ul>
        </div>

      </div>

      {/* 🔥 Bottom Line */}
      <div className="border-t border-blue-700 mt-12 pt-6 text-center text-sm text-blue-300">
        © {new Date().getFullYear()} . All rights reserved.
      </div>

    </footer>
  );
}

export default Footer;