'use client';
import React, { useState } from "react";
import { useRouter } from "next/navigation";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Gallery", href: "/gallery" },
  { label: "Properties", href: "/property/3bhk" },
  // { label: "Features", href: "/experiences" },
  { label: "Contact", href: "/contact" },
  { label: "About", href: "/about" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const router = useRouter();

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-white">
      {/* Desktop Navbar */}
      <nav className="max-w-7xl mx-auto hidden md:flex items-center justify-between px-6 py-3">
        {/* Logo */}
        <div className="flex items-center cursor-pointer" onClick={() => router.push("/")}>
          <img
            src="/assets/logo-removebg-preview.png"
            alt="Chitwan Tourism Hub Logo"
            className="h-14 w-38 object-contain"
            loading="lazy"
          />
        </div>
        {/* Nav Links */}
        <ul className="flex-1 pt-2 flex gap-7 items-center justify-center">
          {navLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="uppercase tracking-wide text-sm font-medium text-gray-800 hover:text-teal-600 transition-colors"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        {/* Action Button */}
        <a
          href="/contact"
          className="ml-6 px-7 py-2 bg-teal-600 text-white font-medium tracking-wide"
          style={{
            borderRadius: 0,
            boxShadow: "none",
            letterSpacing: "0.04em",
            fontSize: "15px",
            border: "none",
            height: "38px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            minWidth: "120px"
          }}
        >
          CONTACT US
        </a>
      </nav>
      {/* Mobile Navbar */}
      <nav className="flex md:hidden items-center justify-between px-4 py-3 bg-white shadow-md">
        {/* Logo */}
        <div className="flex items-center cursor-pointer" onClick={() => router.push("/")}>
          <img
            src="/assets/logo-removebg-preview.png"
            alt="Chitwan Tourism Hub Logo"
            className="h-10 w-24 object-contain"
            loading="lazy"
          />
        </div>
        {/* Hamburger */}
        <button
          className="text-gray-700 focus:outline-none"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Open menu"
        >
          {menuOpen ? (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          ) : (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16m-7 6h7"
              />
            </svg>
          )}
        </button>
      </nav>
      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white shadow-md">
          <ul className="flex flex-col gap-2 px-4 py-3">
            {navLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="block uppercase tracking-wide text-sm font-medium text-gray-800 hover:text-teal-600 transition-colors"
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}