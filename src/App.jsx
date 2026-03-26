import { useState, useEffect } from "react";
import "./index.css";
import Hero from "./components/Hero";
import Navigation from "./components/Navigation";
import About from "./components/About";
import Stack from "./components/Stack";
import HowIWork from "./components/HowIWork";
import Projects from "./components/Projects";
import Footer from "./components/Footer";
import NoiseOverlay from "./components/ui/NoiseOverlay";
import Cursor from "./components/Cursor";

function App() {
  const [isDesktop, setIsDesktop] = useState(true);

  useEffect(() => {
    // czy urzadzenie ma precyzyjny wskaznik (fine to desktop, coarse to telefon)? media to obiekt, ktory ma /matches = true/false
    const media = window.matchMedia("(pointer: fine)");
    setIsDesktop(media.matches);
    const listener = (e) => setIsDesktop(e.matches);
    media.addEventListener("change", listener);
    return () => media.removeEventListener("change", listener);
  }, []);

  return (
    <>
      <div className="antialiased bg-background">
        <NoiseOverlay />
        {isDesktop && <Cursor />}
        <Navigation />
        <Hero />
        <About />
        <Stack />
        {/*<HowIWork />*/}
        <Projects />
        <Footer />
      </div>
    </>
  );
}

export default App;
