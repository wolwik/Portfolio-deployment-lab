import { useState, useEffect } from "react";
import cursorImg from "../assets/black-cursor.png";
import pointerImg from "../assets/black-pointer.png";

export default function Cursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isPointer, setIsPointer] = useState(false);

  useEffect(() => {
    const move = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseOver = (e) => {
      if (e.target.closest("a, button")) {
        setIsPointer(true);
      } else {
        setIsPointer(false);
      }
    };

    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", handleMouseOver);

    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", handleMouseOver);
    };
  }, []);

  return (
    <img
      src={isPointer ? pointerImg : cursorImg}
      alt="cursor"
      style={{
        position: "fixed",
        top: position.y,
        left: position.x,
        width: "26px",
        pointerEvents: "none",
        transform: "translate(-50%, -50%)",
        zIndex: 500,
      }}
    />
  );
}
