import about from "../../data/about.js";

export default function About() {
  return (
    <section
      id="#about"
      className="min-h-screen flex flex-row items-center justify-center px-6 py-20 bg-background"
    >
      <div className="flex w-full max-w-5xl">
        <div>
          <span className="inline-block brutal-border bg-primary text-primary-foreground px-4 py-2 font-fraunces text-lg font-bold  rounded-[25px]">
            1.
          </span>
          <h1>Kim jestem?</h1>
          {about.map((par) => (
            <p>{par}</p>
          ))}
        </div>
        <div>
          <h2>Jak pracuję?</h2>
        </div>
      </div>
    </section>
  );
}
