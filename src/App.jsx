import "./index.css";
import Hero from "./components/Hero";
import Navigation from "./components/Navigation";
import About from "./components/About";
import Stack from "./components/Stack";
import HowIWork from "./components/HowIWork";
import Projects from "./components/Projects";
import Footer from "./components/Footer";
import NoiseOverlay from "./components/ui/NoiseOverlay";

function App() {
  return (
    <>
      <div className="antialiased bg-background">
        <NoiseOverlay />
        <Navigation />
        <Hero />
        <About />
        <Stack />
        <HowIWork />
        <Projects />
        <Footer />
      </div>
    </>
  );
}

export default App;
