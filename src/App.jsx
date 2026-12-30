

import "./App.css";
import CTA from "./CTA/CTA";
import Destination from "./Destination/Destination";
import Footer from "./Footer/Footer";
import HeroSection from "./HeroSection/HeroSection";
import Navbar from "./Navbar/Navbar";
import OurPackage from "./OurPackage/OurPackage";
import Testimonials from "./Testimonials/Testimonials";
import WhyChooseUs from "./WhyChooseUs/WhyChooseUs";

function App() {
  return (
    <>
    <div className="background">
      <Navbar/>
      <HeroSection/>
    </div>
    <Destination/>
    <WhyChooseUs/>
    <OurPackage/>
    <Testimonials/>
    <div className="background2">
    <CTA/>
    </div>
    <Footer/>
    </>
      );
}
export default App;
