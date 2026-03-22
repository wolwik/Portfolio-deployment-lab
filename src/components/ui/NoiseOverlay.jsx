import "./noise.css";

export default function NoiseOverlay() {
  return (
    <div
      className="noise fixed inset-0 z-9999 pointer-events-none opacity-15"
      aria-hidden="true"
    />
  );
}
