import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";
import Navbar from "./components/Navbar";
import Hero from "./pages/Hero";
import PopularStreams from "./pages/PopularStreams";
import Apply from "./pages/Apply";
import Engineering from "./pages/Engineering";
import Medical from "./pages/Medical";
import Management from "./pages/Management";
import Law from "./pages/Law";
import Commerce from "./pages/Commerce";
import Arts from "./pages/Arts";
import HowItWorks from "./pages/HowItWorks";
import FeaturedInstitutions from "./pages/FeaturedInstitutions";
import Stats from "./components/Stats";
import CTA from "./components/CTA";
import Testimonials from "./components/Testimonials";
import Footer from "./components/Footer";
import AboutUs from "./pages/About-Us";
import ScrollToTop from "./components/ScrollToTop";
import WhyChooseUs from "./components/WhyChooseUs";
import CareerCounselling from "./pages/CareerCounselling";

function App() {
  return (
    <BrowserRouter>
    < ScrollToTop/>  
      <Navbar />

      <Routes>
        <Route
          path="/"
          element={
            <>
              <Hero />
              <PopularStreams />
              <WhyChooseUs />
              <HowItWorks />
              <FeaturedInstitutions />
              <Stats />
              <Testimonials />
              <CTA />
              <Footer />

            </>
          }
        />

        <Route path="/apply" element={<Apply />} />
        <Route path="/stream/engineering" element={<Engineering />} />
        <Route path="/stream/medical" element={<Medical />} />
        <Route path="/stream/management" element={<Management />} />
        <Route path="/stream/law" element={<Law />} />
        <Route path="/stream/commerce" element={<Commerce />} />
        <Route path="/stream/arts" element={<Arts />} />
        <Route path="/about-us" element={<AboutUs />} />
        <Route path="/career-counselling" element={<CareerCounselling />} />

      </Routes>

    </BrowserRouter>
  );
}

export default App;