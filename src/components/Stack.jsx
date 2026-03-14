import StackElement from "./StackElement";
import Number from "./ui/Number";

export default function Stack() {
  return (
    <section
      id="#stack"
      className="min-h-screen flex flex-row items-center justify-center px-6 bg-background text-foreground"
    >
      <div className="flex flex-col w-full max-w-6xl">
        <div className="flex flex-col items-center">
          <Number articleIndex={"2."} />
          <h1 className="text-4xl font-black">Stack technologiczny</h1>
        </div>

        <div className="flex flex-col md:flex-row justify-around gap-2 md:gap-5">
          <article className="flex-1  p-8 md:p-10 my-6">
            <h2 className="text-3xl text-center font-black mb-7">Frontend</h2>
            <div className="grid grid-cols-4 gap-3 md:gap-7 flex-wrap">
              <StackElement />
              <StackElement />
              <StackElement />
              <StackElement />
              <StackElement />
              <StackElement />
              <StackElement />
              <StackElement />
              <StackElement />
              <StackElement />
            </div>
          </article>
          <article className="flex-1 p-8 md:p-10 my-6">
            <h2 className="text-3xl text-center font-black mb-7">Fullstack</h2>
            <div className="grid grid-cols-4 gap-3 md:gap-7 flex-wrap">
              <StackElement />
              <StackElement />
              <StackElement />
              <StackElement />
              <StackElement />
              <StackElement />
              <StackElement />
              <StackElement />
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
