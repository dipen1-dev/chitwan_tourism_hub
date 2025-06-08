'use client';

export default function LandDesign() {
  return (
    <section className="relative w-full min-h-screen flex items-center justify-center bg-white">
      <img
        src="/assets/Grey Modern Professional Business Project Presentation.png"
        alt="Land Design Map"
        className="w-full h-screen object-contain"
        style={{ background: "#fff" }}
        draggable={false}
      />
      {/* Optional overlay text or controls can go here */}
    </section>
  );
}