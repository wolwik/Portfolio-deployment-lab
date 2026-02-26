import { useState } from "react";
import { Menu, X } from "lucide-react";
import logoSm from "../assets/logo_sm.png";
import logoS from "../assets/logo_s.png";

export default function Navigation() {
  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Projects", href: "#projects" },
  ];

  const [isOpen, setIsOpen] = useState(false);
  const scrollToSection = (href) => {
    if (href === "#") {
      /* if its only #, scroll to top*/
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      const element = document.getElementById(href);
      element?.scrollIntoView({ behavior: "smooth" });
    }
    setIsOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background brutal-border !border-t-0 !border-x-0">
      <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between ">
        {/* logo */}
        <button onClick={() => scrollToSection("#")}>
          <img src={logoS} alt="Logo" className="w-8 h-auto" />
        </button>
        {/* DFESKTOP NAV */}
        <div className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <button key={link.name} onClick={() => scrollToSection(link.href)}>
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
        <button className="md:hidden p-2" onClick={() => setIsOpen(!isOpen)}>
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
