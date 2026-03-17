import Number from "./ui/Number";
import arrowDown from "../assets/arrow_down.svg";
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
          <h1 className="text-4xl font-black">Jak pracuję?</h1>
          <div className="my-10">
            {howiwork.map((step, index) => {
              const isLast = index === howiwork.length - 1;
              return (
                <>
                  <h2 className="text-2xl my-3">{step.title}</h2>

                  <div className="flex flex-row-reverse">
                    <p>{step.desc}</p>

                    {!isLast && (
                      <img
                        src={arrowDown}
                        alt="Arrow down"
                        className="h-15 w-auto my-5 mx-4"
                      />
                    )}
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
