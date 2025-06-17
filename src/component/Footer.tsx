import React from "react";
import {
  FaTwitter,
  FaFacebookF,
  FaInstagram,
  FaYoutube,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 mt-12">
      <div className="max-w-6xl mx-auto px-4 py-10 flex flex-col items-center">
        {/* Brand & Description */}
        <div className="mb-6 flex flex-col items-center">
          <img
            src="/assets/logo-removebg-preview.png"
            alt="Chitwan Tourism Hub Logo"
            className="h-14 w-auto mb-2"
            loading="lazy"
          />
          <div className="text-lg font-semibold text-gray-800 mb-1 text-center">
            Chitwan Tourism Hub
          </div>
          <div className="text-sm text-gray-500 text-center max-w-xl">
            Discover the heart of Chitwan with our curated selection of luxury villas, unique experiences, and local adventures. Your gateway to the best of nature, culture, and comfort in Nepal.
          </div>
        </div>
        {/* Newsletter */}
        <div className="w-full flex flex-col md:flex-row md:items-center md:justify-center gap-4 mb-8">
          <div className="text-center md:text-right md:mr-6">
            <div className="text-base font-light mb-1">Stay Updated</div>
            <div className="text-xs text-gray-500">
              Get the latest offers, news, and travel inspiration from Chitwan Tourism Hub.
            </div>
          </div>
          <form
            className="flex items-center justify-center mt-2 md:mt-0"
            // onSubmit={e => e.preventDefault()}
          >
            <input
              type="email"
              placeholder="Your email address"
              className="border border-gray-300 rounded-l-md px-4 py-2 w-full max-w-xs focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-transparent"
              required
            />
            <button className="bg-teal-600 hover:bg-teal-700 text-white px-4 py-3 rounded-r-md transition flex items-center justify-center  text-sm font-medium">
              SIGN<span className="ml-2">UP</span>
            </button>
          </form>
        </div>
        {/* Social Icons */}
        <div className="flex space-x-4 mb-6">
          {/* <a href="#" aria-label="Twitter" className="text-gray-500 hover:text-teal-600 text-xl"><FaTwitter /></a> */}
          <a href="https://www.facebook.com/profile.php?id=100083943236420" target="_blank" aria-label="Facebook" className="text-gray-500 hover:text-teal-600 text-xl"><FaFacebookF /></a>
          {/* <a href="#" aria-label="Instagram" className="text-gray-500 hover:text-teal-600 text-xl"><FaInstagram /></a> */}
          <a href="https://www.youtube.com/@cosmorealestates" target="_blank" aria-label="YouTube" className="text-gray-500 hover:text-teal-600 text-xl"><FaYoutube /></a>
        </div>
        {/* Foundation Button */}
        <button className="border border-gray-400 px-4 py-2 rounded text-xs text-gray-700 hover:bg-gray-100 transition mb-8">
          SUPPORT THE FOUNDATION
        </button>
        {/* Links */}
        <div className="w-full border-t border-gray-200 pt-6 pb-2">
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs text-gray-500 font-medium">
            <a href="/">Home</a>
            <a href="/gallery">Gallery</a>
            <a href="/property/3bhk">Properties</a>
            <a href="/contact">Contact</a>
            <a href="/about">About</a>
          </div>
        </div>
        {/* Address */}
        <div className="w-full text-center text-xs text-gray-400 mt-4">
          Chanauli, Chitwan, Nepal 
           {/* <a href="#" className="text-teal-600 font-semibold">GET DIRECTIONS</a> */}
            | 977 1 5314512 | chitwantourismhub25@gmail.com
        </div>
      </div>
    </footer>
  );
}