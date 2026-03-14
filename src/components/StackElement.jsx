export default function StackElement() {
  return (
    <div className="flex flex-col justify-center items-center">
      <img
        src="./icons/js.png"
        className="w-16 md:w-25 h-auto transition-transform duration-300 hover:-translate-y-2"
      ></img>
      <p className="text-sm md:text-base">JavaScript</p>
    </div>
  );
}
