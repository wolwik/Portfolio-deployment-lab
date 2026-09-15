import logo from "../assets/logo.png";
import arrowDown from "../assets/arrow_down.svg";

export default function Hero() {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center px-6 pt-10 bg-background"
    >
      <div className="flex w-full max-w-5xl">
        <div className="w-full md:w-1/2 flex flex-col items-end mt-8 gap-5">
          {/* max-w-5xl w-full - pattern dla containerów w centrum strony, jeśli parent jest wiekszy niż1024px to element nie przekroczy tej szerokości, jeśli jest węższy to się dopasuje*/}
          <img src={logo} alt="Logo" className="w-140 h-auto" />
          <span className="inline-block brutal-border bg-primary text-primary-foreground px-4 py-2 font-fraunces text-lg font-bold  rounded-[25px]">
            Junior Fullstack Developer
          </span>
          {/*
          <p className="md:text-lg text-right max-w-[450px]">
            Projektuję interfejsy i zamieniam je w działające aplikacje webowe.
            Łączę UX, frontend i podstawy pracy z backendem, aby budować
            kompletne rozwiązania.
          </p>
          */}
          <div>
            <button onClick={() => scrollToSection("#about")}>
              <img
                src={arrowDown}
                alt="Arrow down"
                className="h-16 w-auto mt-5 cursor-pointer transition-transform duration-300 hover:translate-y-5"
              />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
