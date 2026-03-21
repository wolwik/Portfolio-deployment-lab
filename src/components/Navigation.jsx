import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import logoS from "../assets/logo_s.png";

export default function Navigation() {
  const navLinks = [
    { name: "Kim jestem?", href: "#about" },
    { name: "Technologie", href: "#stack" },
    { name: "Tak pracuję", href: "#howiwork" },
    { name: "Projekty", href: "#projects" },
  ];

  const [isOpen, setIsOpen] = useState(false);
  const [showLogo, setShowLogo] = useState(false);
  const navRef = useRef(null);

  useEffect(() => {
    // wykonuje kod po wyrenderowaniu komponentu
    const handleScroll = () => {
      //zabezpieczenie przed odwołaniem do null (brak "hero")
      const hero = document.getElementById("hero");
      if (!hero) return;
      // wysokość elementu w pixelach
      const heroHeight = hero.offsetHeight;
      // jezeli aktualna pozycja scrolla w pionie w pixelach...
      // 0 to sama góra, jeżeli wartosc bedzie większa niż wysokość hero to logo się pojawi
      setShowLogo(window.scrollY > heroHeight);
    };

    // wywołaj handleScroll() przy każdym przewinięciu strony (wydajność?)
    window.addEventListener("scroll", handleScroll);

    // opcjonalnie raz żeby był aktualny do startu
    handleScroll();

    // cleanup function (usunięcie komponentu z DOM usuwa nasłuchiwanie scrolla), ważne żeby nie było memory leak
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (!isOpen) return;

      if (navRef.current && !navRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("touchstart", handleOutsideClick);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("touchstart", handleOutsideClick);
    };
  }, [isOpen]);

  const scrollToSection = (href) => {
    if (href === "#") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      const element = document.getElementById(href);
      element?.scrollIntoView({ behavior: "smooth" });
    }
    setIsOpen(false);
  };

  return (
    <nav
      ref={navRef}
      className="fixed w-screen top-0 left-0 right-0 z-50 bg-background brutal-border !border-t-0 !border-x-0"
    >
      <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between ">
        {/* logo */}

        <button
          onClick={() => scrollToSection("#")}
          className={` transition-all duration-400 ease-out ${
            showLogo ? "opacity-100" : "opacity-0 pointer-events-none"
          }`}
        >
          <img src={logoS} alt="Logo" className="w-8 h-auto cursor-pointer" />
        </button>

        {/* DFESKTOP NAV */}
        <div className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <button
              key={link.name}
              onClick={() => scrollToSection(link.href)}
              className="cursor-pointer"
            >
              {link.name}
            </button>
          ))}
          <button
            onClick={() => scrollToSection("#contact")}
            className="brutal-btn bg-primary text-primary-foreground px-4 py-2 font-fraunces text-lg font-bold mt-2"
          >
            Hire me
          </button>
        </div>

        {/* mobile nav button*/}
        <button
          className="md:hidden p-2 cursor-pointer"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* MOBILE NAV */}
      {isOpen && (
        <div className="md:hidden brutal-border !border-t-0 !border-x-0 px-6 pb-6">
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => scrollToSection(link.href)}
                className="cursor-pointer"
              >
                {link.name}
              </button>
            ))}
            <button
              onClick={() => scrollToSection("#contact")}
              className="brutal-btn bg-primary text-primary-foreground px-4 py-2 font-fraunces text-lg font-bold mt-2"
            >
              Hire Me
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
