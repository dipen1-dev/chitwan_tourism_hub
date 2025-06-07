"use client";
import { useState } from "react";

const categories = [
  "ALL",
  "ISLAND",
  "VILLAS",
  "EXPERIENCES",
  "DINING",
  "WELLNESS",
  "WEDDINGS",
];

const images = [
  {
    url: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80",
    category: "ISLAND",
  },
  {
    url: "https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=800&q=80",
    category: "ISLAND",
  },
  {
    url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
    category: "VILLAS",
  },
  {
    url: "https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?auto=format&fit=crop&w=800&q=80",
    category: "VILLAS",
  },
  {
    url: "https://images.unsplash.com/photo-1465156799763-2c087c332922?auto=format&fit=crop&w=800&q=80",
    category: "EXPERIENCES",
  },
  {
    url: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=800&q=80",
    category: "DINING",
  },
  {
    url: "https://images.unsplash.com/photo-1465101178521-c1a9136a3c5a?auto=format&fit=crop&w=800&q=80",
    category: "WELLNESS",
  },
  {
    url: "https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=800&q=80",
    category: "WEDDINGS",
  },
];

export default function GalleryPage() {
  const [selected, setSelected] = useState("ALL");

  const filtered =
    selected === "ALL"
      ? images
      : images.filter((img) => img.category === selected);

  return (
    <div className="min-h-screen pt-24 bg-gray-600">
      <h1 className="text-5xl font-light tracking-wide text-center mt-8 mb-10">
        GALLERY
      </h1>
      <div className="flex justify-center mb-10 gap-2">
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
      <div className="grid grid-cols-4 gap-4 px-8 pb-16">
        {filtered.map((img, i) => (
          <div key={i} className="w-full h-64 overflow-hidden rounded">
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
  );
}