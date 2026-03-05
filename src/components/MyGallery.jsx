import { useState } from "react";
import img1 from "../assets/test_images/1.jpg";
import img2 from "../assets/test_images/2.jpg";
import img3 from "../assets/test_images/3.jpg";

const images = [img1, img2, img3];

export default function MyGallery() {
  const [index, setIndex] = useState(0);

  const next = () => setIndex((index + 1) % images.length);
  const prev = () => setIndex((index - 1 + images.length) % images.length);

  return (
    <div className="gallery">
      <button onClick={prev}>◀</button>
      <img
        src={images[index]}
        alt={`Slide ${index}`}
        className="h-[60vh] w-auto"
      />
      <button onClick={next}>▶</button>
    </div>
  );
}
