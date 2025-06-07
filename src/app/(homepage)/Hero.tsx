'use client'
import React from "react";

export default function Hero() {
  return (
    <section className="relative min-h-screen w-full overflow-hidden flex items-center justify-center">
    {/* Background Video */}
    <video
        className="absolute inset-0 w-full h-full object-cover"
        src="/assets/videos/droneshot.mp4"
        //  src="https://cdn.pixabay.com/video/2024/06/04/215260_large.mp4"
        autoPlay
        loop
        muted
        playsInline
    />
    {/* Overlay */}
      <div className="absolute inset-0 bg-black/40" />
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