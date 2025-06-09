'use client';
import React, { useEffect, useState } from "react";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Gallery", href: "/gallery" },
  { label: "Properties", href: "/property" },
//   { label: "Features", href: "/experiences" },
  { label: "Contact", href: "/contact" },
  { label: "About", href: "/about" },
];

export default function HomeNavbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-colors duration-300 ${
        scrolled ? "bg-white shadow-md" : "bg-transparent"
      }`}
      style={{ backdropFilter: scrolled ? "none" : "blur(2px)" }}
    >
      <nav className="max-w-7xl mx-auto flex items-center justify-between px-6 py-3">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <span className="rounded-full border border-gray-400 p-2 text-xl font-bold text-teal-700 bg-white">
            {/* Replace with logo if needed */}
            CT
          </span>
          <span
            className={`hidden md:block font-semibold tracking-widest text-lg transition-colors duration-300 ${
              scrolled ? "text-teal-700" : "text-white"
            }`}
          >
            Chitwan Tourism Hub
          </span>
        </div>
        {/* Nav Links */}
        <ul className="flex gap-7 items-center">
          {navLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className={`uppercase tracking-wide text-sm font-medium transition-colors ${
                  scrolled ? "text-gray-800" : "text-white"
                } hover:text-teal-600`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        {/* Action Button */}
        <a
          href="/book"
          className="ml-6 px-5 py-2 rounded-full bg-teal-600 text-white font-semibold shadow hover:bg-teal-700 transition"
        >
          Contact Us
        </a>
      </nav>
    </header>
  );
}