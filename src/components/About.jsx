import about from "../../data/about.jsx";
import Number from "./ui/Number";

export default function About() {
  return (
    <section
      id="#about"
      className="min-h-screen flex flex-row items-center justify-center px-6 bg-background"
    >
      <div className="flex w-full max-w-5xl">
        <div>
          <Number articleIndex={"1."} />

          <h1 className="text-4xl font-black">Kim jestem?</h1>

          <div className="mt-4 text-justify">
            {about.map((par, id) => (
              <p key={id} className="py-2">
                {par}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
