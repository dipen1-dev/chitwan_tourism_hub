import React from "react";

export default function Info() {
  return (
    <section className="w-full py-10 flex flex-col items-center bg-gradient-to-b from-white to-gray-50 px-0">
      <div className="max-w-6xl w-full mx-auto text-center px-0">
        <h2 className="text-lg mb-8 md:text-xl font-semibold tracking-wide text-black">
          THE FOUNDATION OF A VISIONARY DESTINATION
        </h2>
        <p className="text-sm md:text-base font-light text-black mb-8">
          Our project site, just 8 kilometers ahead of Chanauli Malpot at
          Dibyanagar Ghandruk Chowk, Chitwan, is where dreams are taking
          shape. Spanning{" "}
          <span className="font-semibold text-teal-700">20 bighas</span> of
          prime land—with plans to expand beyond{" "}
          <span className="font-semibold text-teal-700">50 bighas</span>—this
          is the birthplace of Nepal’s first Hotel Resort &amp; Farmhouse City.
        </p>
        <p className="text-sm text-gray-700 mb-8">
          Construction is underway to create a world-class destination that will
          blend luxury, nature, and opportunity. Every brick laid here is a step
          toward a vibrant future for Chitwan and Nepal’s tourism.
        </p>
        <div className="flex flex-wrap gap-6 justify-center mt-2">
          <span className="inline-block bg-gray-100 text-gray-700 px-3 py-0.5 text-sm font-medium border-b-2 border-teal-600">
            20+ Bighas Under Development
          </span>
          <span className="inline-block bg-gray-100 text-gray-700 px-3 py-0.5 text-sm font-medium border-b-2 border-teal-600">
            Future Expansion Planned
          </span>
          <span className="inline-block bg-gray-100 text-gray-700 px-3 py-0.5 text-sm font-medium border-b-2 border-teal-600">
            Creating Jobs &amp; Opportunities
          </span>
        </div>
      </div>
    </section>
  );
}