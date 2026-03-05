import "./index.css";
import Hero from "./components/Hero";
import Navigation from "./components/Navigation";
import About from "./components/About";
import Stack from "./components/Stack";
import Projects from "./components/Projects";
import WhiteNoise from "./components/WhiteNoise";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <body className="antialiased bg-background">
        <WhiteNoise />
        <Navigation />
        <Hero />
        <About />
        <Stack />
        <Projects />
        <Footer />
      </body>
    </>
  );
}

export default App;
