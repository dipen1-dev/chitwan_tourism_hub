'use client';
import React, { useEffect, useState } from "react";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Gallery", href: "/gallery" },
  { label: "Properties", href: "/property/3bhk" },
  { label: "Contact", href: "/contact" },
  { label: "About", href: "/about" },
];

export default function HomeNavbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-colors duration-300   ${scrolled ? "w-full bg-white shadow-md" : "bg-transparent"}`}
    >
      {/* Desktop Navbar */}
      <nav
        className={`
          max-w-7xl mx-auto hidden md:flex items-center justify-between px-6 py-3
          
        `}
        style={{ backdropFilter: scrolled ? "none" : "blur(2px)" }}
      >
        {/* Logo */}
        <div className="flex items-center">
          <img
            src="/assets/logo-removebg-preview.png"
            alt="Chitwan Tourism Hub Logo"
            className="h-16 w-38 object-contain"
            loading="lazy"
          />
        </div>
        {/* Nav Links */}
        <ul className="flex-1 flex gap-7 items-center justify-center">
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
          href="/contact"
          className="ml-6 px-7 py-2 bg-teal-600 text-white font-medium tracking-wide"
          style={{
            borderRadius: 0,
            boxShadow: "none",
            transition: "background-color 0.3s",
          }}
        >
          CONTACT US
        </a>
      </nav>

      {/* Mobile Navbar */}
      <nav className="flex md:hidden items-center justify-between px-4 py-3 bg-white shadow-md">
        {/* Logo */}
        <div className="flex items-center">
          <img
            src="/assets/logo-removebg-preview.png"
            alt="Chitwan Tourism Hub Logo"
            className="h-12 w-28 object-contain"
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
            <svg width="28" height="28" fill="none" viewBox="0 0 24 24">
              <path stroke="currentColor" strokeWidth="2" strokeLinecap="round" d="M6 6l12 12M6 18L18 6" />
            </svg>
          ) : (
            <svg width="28" height="28" fill="none" viewBox="0 0 24 24">
              <path stroke="currentColor" strokeWidth="2" strokeLinecap="round" d="M4 8h16M4 16h16" />
            </svg>
          )}
        </button>
      </nav>
      {/* Mobile Menu */}
      {menuOpen && (
        <div className="fixed inset-0 bg-white z-50 flex flex-col pt-6 px-4 animate-fade-in">
          <div className="flex items-center justify-between mb-8">
            <img
              src="/assets/logo-removebg-preview.png"
              alt="Chitwan Tourism Hub Logo"
              className="h-12 w-28 object-contain"
              loading="lazy"
            />
            <button
              className="text-gray-700"
              onClick={() => setMenuOpen(false)}
              aria-label="Close menu"
            >
              <svg width="32" height="32" fill="none" viewBox="0 0 24 24">
                <path stroke="currentColor" strokeWidth="2" strokeLinecap="round" d="M6 6l12 12M6 18L18 6" />
              </svg>
            </button>
          </div>
          <ul className="flex flex-col gap-2 mb-8">
            {navLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="block w-full py-4 px-2 text-lg text-gray-800 font-medium border-b border-gray-200 uppercase"
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="/contact"
            className="w-full px-7 py-3 bg-teal-600 text-white font-medium tracking-wide text-center"
            style={{
              borderRadius: 0,
              boxShadow: "none",
              transition: "background-color 0.3s",
              letterSpacing: "0.04em",
              fontSize: "15px",
            }}
            onClick={() => setMenuOpen(false)}
          >
            CONTACT US
          </a>
        </div>
      )}
    </header>
  );
}