import Number from "./ui/Number";
import arrowDown from "../assets/arrow_down_long.svg";
import howiwork from "../../data/howiwork.js";

export default function HowIWork() {
  return (
    <section
      id="#howiwork"
      className="min-h-screen flex flex-row items-center justify-center px-6 bg-background"
    >
      <div className="flex w-full max-w-5xl">
        <div>
          <Number articleIndex={"3."} />
          <h1 className="text-4xl font-black">Tak pracuję</h1>
          <div className="my-10">
            {howiwork.map((step, index) => {
              const isLast = index === howiwork.length - 1;
              return (
                <>
                  <div className="grid grid-cols-[auto_1fr] grid-rows-[auto_auto] items-start gap-x-5 md:gap-x-12 mb-14">
                    <h1 className="text-4xl font-black text-center opacity-50">
                      {index + 1}
                    </h1>
                    <h2 className="text-2xl">{step.title}</h2>

                    <img
                      src={arrowDown}
                      alt="Arrow down"
                      className={`h-10 w-auto mt-8 mx-4 ${isLast ? "invisible" : ""}`}
                    />

                    <p className="mt-1">{step.desc}</p>
                  </div>
                </>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
