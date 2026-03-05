import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import img1 from "../assets/test_images/1.jpg";
import img2 from "../assets/test_images/2.jpg";
import img3 from "../assets/test_images/3.jpg";

export default function Gallery() {
  const images = [img1, img2, img3];
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: true,
  };

  return (
    <Slider {...settings}>
      {images.map((src, i) => (
        <div key={i} className="flex justify-center items-center">
          <img
            src={src}
            alt={`Slide ${i}`}
            className="max-w-full max-h-[400px] object-contain rounded-lg"
          />
        </div>
      ))}
    </Slider>
  );
}
