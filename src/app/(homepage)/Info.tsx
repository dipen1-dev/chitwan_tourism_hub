import React from "react";

export default function Info() {
  return (
    <section className="w-full py-16 flex flex-col items-center bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-6xl w-full flex flex-col md:flex-row items-center justify-between gap-10 mx-auto">
        {/* Left Badge */}
        <div className="flex-1 flex justify-center">
          <img
            src="https://dummyimage.com/120x120/ccb97e/fff&text=Eco+Award"
            alt="Eco Award"
            className="w-28 h-28 object-contain rounded-full shadow-lg"
          />
        </div>
        {/* Center Text */}
        <div className="flex-[2] text-center px-2">
          <h2 className="text-2xl md:text-3xl font-semibold mb-4 tracking-wide text-black">
            NATURE. LUXURY. CONNECTION.
          </h2>
          <p className="text-lg md:text-xl font-light text-black mb-4">
            Escape to Chitwan Tourism Hub, where lush landscapes meet mindful
            hospitality. Our sanctuary blends comfort and sustainability, inviting
            you to reconnect with nature and yourself.
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center mt-4">
            <span className="inline-block bg-gray-100 text-gray-700 px-4 py-1 rounded-full text-sm font-medium shadow">
              Eco-Friendly Retreat
            </span>
            <span className="inline-block bg-gray-100 text-gray-700 px-4 py-1 rounded-full text-sm font-medium shadow">
              Award-Winning Service
            </span>
            <span className="inline-block bg-gray-100 text-gray-700 px-4 py-1 rounded-full text-sm font-medium shadow">
              Community Driven
            </span>
          </div>
        </div>
        {/* Right Badge */}
        <div className="flex-1 flex justify-center">
          <img
            src="https://dummyimage.com/100x120/cccccc/000&text=Green+Certified"
            alt="Green Certified"
            className="w-24 h-28 object-contain shadow-lg"
          />
        </div>
      </div>
    </section>
  );
}