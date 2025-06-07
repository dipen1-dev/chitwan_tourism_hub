import React from "react";
import {
  FaWeixin,
  FaTwitter,
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaLinkedinIn,
  FaPinterestP,
  FaGithub,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 mt-12">
      <div className="max-w-6xl mx-auto px-4 py-10 flex flex-col items-center">
        {/* Newsletter */}
        <div className="w-full flex flex-col md:flex-row md:items-center md:justify-center gap-4 mb-6">
          {/* <div className="text-center md:text-right md:mr-6">
            <div className="text-lg font-light mb-1">the latest</div>
            <div className="text-xs text-gray-500">
              Top offer updates for a perfect stay at the picturesque island resort
            </div>
          </div> */}
          <button className="bg-teal-600 hover:bg-teal-700 text-white px-8 py-2 rounded transition flex items-center justify-center mx-auto md:mx-0 mt-2 md:mt-0 text-sm font-medium">
            SIGN UP <span className="ml-2">✔</span>
          </button>
        </div>
        {/* Social Icons */}
        <div className="flex space-x-4 mb-6">
          <a href="#" aria-label="WeChat" className="text-gray-500 hover:text-teal-600 text-xl"><FaWeixin /></a>
          <a href="#" aria-label="Twitter" className="text-gray-500 hover:text-teal-600 text-xl"><FaTwitter /></a>
          <a href="#" aria-label="Facebook" className="text-gray-500 hover:text-teal-600 text-xl"><FaFacebookF /></a>
          <a href="#" aria-label="Instagram" className="text-gray-500 hover:text-teal-600 text-xl"><FaInstagram /></a>
          <a href="#" aria-label="YouTube" className="text-gray-500 hover:text-teal-600 text-xl"><FaYoutube /></a>
          <a href="#" aria-label="LinkedIn" className="text-gray-500 hover:text-teal-600 text-xl"><FaLinkedinIn /></a>
          <a href="#" aria-label="Pinterest" className="text-gray-500 hover:text-teal-600 text-xl"><FaPinterestP /></a>
          <a href="#" aria-label="GitHub" className="text-gray-500 hover:text-teal-600 text-xl"><FaGithub /></a>
        </div>
        {/* Foundation Button */}
        <button className="border border-gray-400 px-4 py-2 rounded text-xs text-gray-700 hover:bg-gray-100 transition mb-8">
          SUPPORT THE FOUNDATION
        </button>
        {/* Links */}
        <div className="w-full border-t border-gray-200 pt-6 pb-2">
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs text-gray-500 font-medium">
            <a href="#">LOCATION & ACCESS</a>
            <a href="#">MEDIA</a>
            <a href="#">DONATION POLICY</a>
            <a href="#">CAREERS & INTERNSHIPS</a>
            <a href="#">BLOG</a>
            <a href="#">ABOUT</a>
            <a href="#">PRIVACY POLICY</a>
            <a href="#">TERMS & CONDITIONS</a>
            <a href="#">SITEMAP</a>
            <a href="#">AWARDS</a>
            <a href="#">CONTACT</a>
          </div>
        </div>
        {/* Address */}
        <div className="w-full text-center text-xs text-gray-400 mt-4">
          Chitwan - 01, Ghandaki, Nepal
           {/* <a href="#" className="text-teal-600 font-semibold">GET DIRECTIONS</a> */}
            | +977 000 000 000 000 | chitwan-tourism-hub@cosmorealestates.com
        </div>
      </div>
    </footer>
  );
}