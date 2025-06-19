'use client'
import React, { useRef } from "react";

export default function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);



  return (
    <section className="relative min-h-[65vh] h-[65vh] w-full overflow-hidden flex items-center justify-center">
    {/* Background Video */}
    <video
        ref={videoRef}
        className="absolute inset-0 w-full h-full object-cover"
        src="/assets/videos/cth.mp4"
        //  src="https://cdn.pixabay.com/video/2024/06/04/215260_large.mp4"
        autoPlay
        loop
        muted
        playsInline
    />
    {/* Overlay */}
    <div className="absolute inset-0 bg-black/10" />

    {/* Floating Cards */}
    {/* Booking Card */}
    {/* <div className="absolute top-16 right-16 z-20 bg-white/80 backdrop-blur-md rounded-lg shadow-lg p-6 w-80 max-w-full">
      <div className="flex justify-between mb-4">
        <div>
          <div className="text-xs text-gray-600">ARRIVAL</div>
          <div className="font-bold text-lg">JUNE<br /><span className="text-2xl">08</span></div>
        </div>
        <div>
          <div className="text-xs text-gray-600">DEPARTURE</div>
          <div className="font-bold text-lg">JUNE<br /><span className="text-2xl">09</span></div>
        </div>
      </div>
      <button className="w-full bg-emerald-600 text-white py-2 rounded font-semibold mb-3 hover:bg-emerald-700 transition">
        CHECK AVAILABILITY
      </button>
      <ul className="text-xs text-gray-700 space-y-1">
        <li>✔ Complimentary Gifts</li>
        <li>✔ Priority for free upgrade on arrival</li>
        <li>✔ Exclusive rates on selected experiences</li>
      </ul>
    </div> */}

    {/* Offer Card */}
    <div className="absolute bottom-12 gap-4 right-16 z-20 bg-white/70 backdrop-blur-md shadow-lg p-4 flex w-[400px] max-w-full hidden md:flex">
      <img
        src="/assets/Grey Modern Professional Business Project Presentation(1).png"
        alt="Resort"
        className="rounded mr-3 mt-1 object-cover w-20 h-16"
      />
      <div className="flex-1">
        <div className="font-semibold text-gray-800 text-sm mb-4">3 BHK / 4 BHK / 5BHK - Available</div>
        {/* <div className="text-xs text-gray-600 mb-2">Book your stay and receive a free night</div> */}
        <button
          className="px-7 py-2 bg-teal-600 text-white font-medium tracking-wide"
          style={{
            borderRadius: 0,
            boxShadow: "none",
            letterSpacing: "0.04em",
            fontSize: "12px",
            border: "none",
            height: "30px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            minWidth: "120px"
          }}
        >
          <a href="/property/3bhk" className="w-full h-full flex items-center justify-center">
            VIEW OFFER
          </a>
        </button>
      </div>
    </div>
    
    {/* Content */}
    <div className="relative z-10 text-center text-white px-4">
      <h1 className="text-4xl md:text-6xl font-bold drop-shadow-lg mb-4">
        Discover Chitwan’s Wonders
      </h1>
      <p className="text-lg md:text-2xl font-medium drop-shadow">
        Adventure, Nature, and Culture Await You
      </p>
    </div>
    </section>
  );
}