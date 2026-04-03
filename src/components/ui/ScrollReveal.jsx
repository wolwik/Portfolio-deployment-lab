import { useEffect, useRef, useState } from "react";

const ScrollReveal = ({ children, maxOffset = 20, maxRot = 5 }) => {
  const ref = useRef();
  const [visible, setVisible] = useState(false);

  const randX = (Math.random() - 0.5) * 2 * maxOffset; // -maxOffset..+maxOffset
  const randY = (Math.random() - 0.5) * 2 * maxOffset; // -maxOffset..+maxOffset
  const randRot = (Math.random() - 0.5) * 2 * maxRot; // -maxRot..+maxRot

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(ref.current);
        }
      },
      { threshold: 0.5 },
    );

    if (ref.current) observer.observe(ref.current);

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="scroll-reveal-simple"
      style={{
        transform: visible
          ? "translate(0,0) rotate(0deg)"
          : `translate(${randX}px, ${randY}px) rotate(${randRot}deg)`,
      }}
    >
      {children}
    </div>
  );
};

export default ScrollReveal;
