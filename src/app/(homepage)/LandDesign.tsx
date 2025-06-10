'use client';

export default function LandDesign() {
  return (
    <section className="relative w-full flex flex-col items-center justify-center bg-gradient-to-b py-12">
      {/* Decorative Top Left Accent */}
      {/* <div className="absolute top-0 left-0 w-24 h-24 bg-gradient-to-br from-teal-600/10 to-transparent z-10 pointer-events-none" /> */}
      {/* Decorative Bottom Right Accent */}
      <div className="absolute bottom-0 right-0 w-24 h-24 bg-gradient-to-tl from-teal-600/10 to-transparent z-10 pointer-events-none" />

      <div className="relative w-full max-w-4xl flex flex-col items-center px-2">
        {/* Map Image */}
        <div className="w-full flex justify-center items-center mb-6">
          <img
            src="/assets/Grey Modern Professional Business Project Presentation.png"
            alt="Land Design Map"
            className="object-contain w-full max-h-[80vh] bg-white"
            draggable={false}
          />
        </div>
        {/* Masterplan Overview */}
        <div className="w-full bg-white/90 border-l-4 border-teal-600 shadow-lg px-6 py-6 flex flex-col items-start justify-center">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4 tracking-wide">
            Masterplan Overview
          </h2>
          <p className="text-sm text-gray-700 mb-3">
            Explore the visionary layout of our 20+ bighas of prime land, designed
            for elegance, connectivity, and harmony with nature. Each plot and
            amenity is thoughtfully placed to create a world-class destination for
            living, leisure, and investment.
          </p>
          <div className="flex flex-wrap gap-2 justify-start mt-1">
            <span className="inline-block bg-gray-100 text-gray-700 px-2 py-0.5 text-xs font-medium border-b-2 border-teal-600">
              Secure Gated Entry
            </span>
            <span className="inline-block bg-gray-100 text-gray-700 px-2 py-0.5 text-xs font-medium border-b-2 border-teal-600">
              Landscaped Gardens
            </span>
            <span className="inline-block bg-gray-100 text-gray-700 px-2 py-0.5 text-xs font-medium border-b-2 border-teal-600">
              Wide Paved Roads
            </span>
            <span className="inline-block bg-gray-100 text-gray-700 px-2 py-0.5 text-xs font-medium border-b-2 border-teal-600">
              Iconic Entrance
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}