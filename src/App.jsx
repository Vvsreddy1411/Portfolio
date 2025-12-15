import { useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import CaseStudies from "./components/CaseStudies";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import { AnimatePresence } from "framer-motion";

function App() {
  useEffect(() => {
    // Disable browser scroll restoration
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }

    // Force scroll to top on refresh
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-gray-950 text-white min-h-screen font-sans">
      
      {/* Navbar */}
      <Navbar />

      {/* Hero Section (TOP) */}
      <Hero />

      {/* Main Content */}
      <main className="relative z-10">
        <About />
        <CaseStudies />
        <Skills />
        <Contact />
      </main>

      {/* AnimatePresence for modals */}
      <AnimatePresence />
    </div>
  );
}

export default App;
