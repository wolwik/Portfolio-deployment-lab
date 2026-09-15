import linkedin from "../assets/linkedin.png";
import github from "../assets/github.png";
import behance from "../assets/behance.png";
import mailicon from "../assets/mail-icon.png";
import ScrollReveal from "./ui/ScrollReveal";

export default function Footer() {
  return (
    <>
      <section
        id="#contact"
        className="flex flex-row items-center justify-center px-6 py-20 bg-foreground text-background overflow-hidden"
      >
        <div className="flex w-full max-w-3xl flex-col justify-between">
          {/* lewa strona */}
          <div className="flex flex-col items-start">
            <p className="text-lg">Szukasz Fullstack Developera?</p>
            <p className="text-lg">
              A może masz pomysł na własną stronę internetową?
            </p>
            <h1 className="text-4xl font-black mt-4">Skontaktuj się ze mną!</h1>
          </div>
          <ScrollReveal>
            <div className="brutal-card dark flex w-full p-5 my-8">
              <img src={mailicon} className="h-15 w-auto mr-5" />
              <div>
                <p className="text-lg font-bold">Adres e-mail</p>
                <p>
                  <a href="mailto:kosoglos34@gmail.com">kosoglos34@gmail.com</a>
                </p>
              </div>
            </div>
          </ScrollReveal>

          <div className="flex flex-col md:flex-row justify-between gap-5 md:gap-10 mx-7 md:mx-0">
            <a
              href="https://www.linkedin.com/in/emilia-sabo-3109ba285/"
              target="_blank"
              rel="noreferrer"
              className="brutal-btn dark font-fraunces font-black md:text-lg bg-blue-800 text-oklch(97.001% 0.04168 92.208) px-5 py-2 flex justify-center items-center gap-2 flex-1/3"
            >
              <img src={linkedin} className="inline h-5 w-auto" />
              Linkedin
            </a>
            <a
              href="https://github.com/wolwik"
              target="_blank"
              rel="noreferrer"
              className="brutal-btn dark font-fraunces font-black md:text-lg bg-mist-800 text-oklch(97.001% 0.04168 92.208) px-5 py-2 flex justify-center items-center gap-2 flex-1/3"
            >
              <img src={github} className="inline h-5 w-auto" />
              Github
            </a>
            <a
              href="https://www.behance.net/emiliasabo"
              target="_blank"
              rel="noreferrer"
              className="brutal-btn dark font-fraunces font-black md:text-lg bg-purple-800 text-oklch(97.001% 0.04168 92.208) px-5 py-2 flex justify-center items-center gap-2 flex-1/3"
            >
              <img src={behance} className="inline h-5 w-auto" />
              Behance
            </a>
          </div>

          {/* prawa strona
          dodac tu formularz, stack: Resend + Vercel 
          <div className="flex-1">
            <div className="brutal-card-light">
              <p>Formularz</p>
            </div>
          </div>
          */}
        </div>
      </section>
      <div className="bg-foreground text-background border-t-2 border-background ">
        <p className=" text-center py-4 px-8 text-xs md:text-sm opacity-80">
          © 2026 | build with passion and strong black coffee
        </p>
      </div>
    </>
  );
}
