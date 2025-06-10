"use client";
import Navbar from "@/component/Navbar";
import { useState } from "react";

const categories = [
  "ALL",
  "Front",
  "Road",
  "Illustration",
  "Wellness",
];

const images = [
  { url: "/assets/WhatsApp Image 2025-06-02 at 8.02.58 PM.jpeg", category: "ISLAND" },
  { url: "/assets/WhatsApp Image 2025-06-02 at 8.02.59 PM.jpeg", category: "ISLAND" },
  { url: "/assets/WhatsApp Image 2025-06-02 at 8.02.59 PM (1).jpeg", category: "VILLAS" },
  { url: "/assets/WhatsApp Image 2025-06-02 at 8.03.00 PM.jpeg", category: "VILLAS" },
  { url: "/assets/WhatsApp Image 2025-06-02 at 8.03.00 PM (1).jpeg", category: "EXPERIENCES" },
  { url: "/assets/WhatsApp Image 2025-06-02 at 8.03.00 PM (2).jpeg", category: "DINING" },
  { url: "/assets/WhatsApp Image 2025-06-02 at 8.03.01 PM.jpeg", category: "WELLNESS" },
  { url: "/assets/WhatsApp Image 2025-06-02 at 8.03.01 PM (1).jpeg", category: "WEDDINGS" },
  { url: "/assets/WhatsApp Image 2025-06-02 at 8.03.01 PM (2).jpeg", category: "ISLAND" },
  { url: "/assets/WhatsApp Image 2025-06-02 at 8.03.02 PM.jpeg", category: "VILLAS" },
  { url: "/assets/WhatsApp Image 2025-06-02 at 8.03.02 PM (1).jpeg", category: "EXPERIENCES" },
  { url: "/assets/WhatsApp Image 2025-06-02 at 8.03.02 PM (2).jpeg", category: "DINING" },
  { url: "/assets/WhatsApp Image 2025-06-02 at 8.03.03 PM.jpeg", category: "WELLNESS" },
  { url: "/assets/WhatsApp Image 2025-06-02 at 8.03.03 PM (1).jpeg", category: "WEDDINGS" },
  { url: "/assets/WhatsApp Image 2025-06-02 at 8.03.04 PM.jpeg", category: "ISLAND" },
  { url: "/assets/WhatsApp Image 2025-06-02 at 8.03.04 PM (1).jpeg", category: "VILLAS" },
];

export default function GalleryPage() {
  const [selected, setSelected] = useState("ALL");

  const filtered =
    selected === "ALL"
      ? images
      : images.filter((img) => img.category === selected);

  return (
    <>
      <Navbar />
      <div className="min-h-screen pt-24 bg-white-600">
        <h1 className="text-5xl font-light tracking-wide text-center mt-8 mb-10">
          GALLERY
        </h1>
        <div className="flex justify-center mb-10 gap-2 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelected(cat)}
              className={`px-6 py-2 border ${
                selected === cat
                  ? "border-teal-600 text-teal-600 bg-white"
                  : "border-transparent text-gray-700 bg-transparent"
              } rounded-none font-normal text-base tracking-wide transition`}
              style={{
                boxShadow:
                  selected === cat
                    ? "0 2px 8px 0 rgba(0,0,0,0.03)"
                    : undefined,
              }}
            >
              {cat}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10 px-4 md:px-8 pb-16">
          {filtered.map((img, i) => (
            <div key={i} className="w-full h-64 overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={img.url}
                alt=""
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                draggable={false}
              />
            </div>
          ))}
        </div>
      </div>
    </>
  );
}