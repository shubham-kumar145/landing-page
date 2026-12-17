import useReveal from "./hooks/useReveal";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Merge from "./components/Merge";
import Features from "./components/Features";
import Marketplace from "./components/Marketplace";
import Discover from "./components/Discover";
import Audience from "./components/Audience";
import VendorDashboard from "./components/VendorDashboard";
import HowItWorks from "./components/HowItWorks";
import Trust from "./components/Trust";
import FAQ from "./components/FAQ";
import CTA from "./components/CTA";
import Footer from "./components/Footer";

export default function App() {
  useReveal();

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Merge />
        <Features />
        <Discover />
        <Marketplace />
        <Audience />
        <VendorDashboard />
        <HowItWorks />
        <Trust />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
