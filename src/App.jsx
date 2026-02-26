import "./index.css";
import Hero from "./components/Hero";
import Navigation from "./components/Navigation";
import About from "./components/About";
import Stack from "./components/Stack";
import Projects from "./components/Projects";

function App() {
  return (
    <>
      <body className="antialiased bg-background">
        <Navigation />
        <Hero />
        <About />
        <Stack />
        <Projects />
      </body>
    </>
  );
}

export default App;
