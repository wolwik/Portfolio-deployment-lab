import whitenoiseDesktop from "../assets/whitenoise_desktop.png";
import whitenoiseMobile from "../assets/whitenoise_mobile.png";

export default function WhiteNoise() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-70 select-none opacity-10"
    >
      <picture className="block h-full w-full">
        <source media="(max-width: 767px)" srcSet={whitenoiseMobile} />
        <img
          src={whitenoiseDesktop}
          alt=""
          className="h-full w-full object-cover"
          draggable="false"
        />
      </picture>
    </div>
  );
}
