export default function Number({ articleIndex }) {
  let number = articleIndex;
  return (
    <div className="w-[60px] h-[50px] md:w-[80px] md:h-[50px] brutal-border bg-primary text-primary-foreground px-3 md:px-5 py-2 font-fraunces text-lg font-black rounded-4xl my-5 ">
      <span className="text-xl">{number}</span>
    </div>
  );
}
