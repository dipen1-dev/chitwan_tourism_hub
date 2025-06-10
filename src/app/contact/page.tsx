'use client'

import Navbar from "@/component/Navbar";

export default function ContactForm() {
  return (
    <>
    <Navbar />
    <div className="mt-16 min-h-screen bg-gray-50 flex flex-col items-center py-12 px-4">
      <div className="w-full max-w-4xl">
        <h1 className="text-3xl font-semibold tracking-tight text-gray-900 mb-2">CONTACT</h1>
        <p className="text-gray-600 mb-1">Contact us by filling in the form below. We will get back to you as soon as possible.</p>
        <p className="text-xs text-gray-400 mb-8">* = mandatory field</p>
        <form className="grid grid-cols-2 gap-x-8 gap-y-6 bg-white p-8 border border-gray-200 shadow-sm">
          {/* Title */}
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1 uppercase tracking-wide">Title*</label>
            <select className="block w-full border-b border-gray-400 bg-transparent px-2 py-2 text-gray-900 focus:outline-none focus:border-teal-600 appearance-none">
              <option>Please Select</option>
              <option>Mr</option>
              <option>Ms</option>
              <option>Mrs</option>
            </select>
          </div>
          {/* Nature of Enquiry */}
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1 uppercase tracking-wide">Nature of Enquiry*</label>
            <select className="block w-full border-b border-gray-400 bg-transparent px-2 py-2 text-gray-900 focus:outline-none focus:border-teal-600 appearance-none">
              <option>Please Select</option>
              <option>Booking</option>
              <option>General</option>
            </select>
          </div>
          {/* First Name */}
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1 uppercase tracking-wide">First Name*</label>
            <input type="text" className="block w-full border-b border-gray-400 bg-transparent px-2 py-2 text-gray-900 focus:outline-none focus:border-teal-600" />
          </div>
          {/* How did you hear of us? */}
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1 uppercase tracking-wide">How did you hear of us?</label>
            <select className="block w-full border-b border-gray-400 bg-transparent px-2 py-2 text-gray-900 focus:outline-none focus:border-teal-600 appearance-none">
              <option>Please Select</option>
              <option>Internet</option>
              <option>Friend</option>
              <option>Other</option>
            </select>
          </div>
          {/* Surname */}
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1 uppercase tracking-wide">Surname*</label>
            <input type="text" className="block w-full border-b border-gray-400 bg-transparent px-2 py-2 text-gray-900 focus:outline-none focus:border-teal-600" />
          </div>
          {/* Message */}
          <div rowSpan={2} className="row-span-2">
            <label className="block text-xs font-medium text-gray-700 mb-1 uppercase tracking-wide">Message</label>
            <textarea rows={5} className="block w-full border-b border-gray-400 bg-transparent px-2 py-2 text-gray-900 focus:outline-none focus:border-teal-600 resize-none" />
          </div>
          {/* Email */}
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1 uppercase tracking-wide">Email*</label>
            <input type="email" className="block w-full border-b border-gray-400 bg-transparent px-2 py-2 text-gray-900 focus:outline-none focus:border-teal-600" />
          </div>
          {/* Subscribe */}
          {/* <div className="flex items-center mt-2">
            <input type="checkbox" className="border-gray-400 focus:ring-0 focus:border-teal-600 mr-2" />
            <label className="text-xs text-gray-700">Subscribe to our newsletter?</label>
          </div> */}
          {/* Telephone */}
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1 uppercase tracking-wide">Telephone</label>
            <input type="text" className="block w-full border-b border-gray-400 bg-transparent px-2 py-2 text-gray-900 focus:outline-none focus:border-teal-600" />
          </div>
          {/* Recaptcha */}
          {/* <div> */}
            {/* <label className="block text-xs font-medium text-gray-700 mb-1 uppercase tracking-wide">Please select "I'm not a robot"</label>
            <div className="mt-2">
              
              <div className="w-48 h-14 border border-gray-300 flex items-center justify-center text-gray-400 text-xs">reCAPTCHA</div>
            </div>
          </div> */}
          {/* Address */}
          <div className="col-span-1">
            <label className="block text-xs font-medium text-gray-700 mb-1 uppercase tracking-wide">Address</label>
            <textarea rows={3} className="block w-full border-b border-gray-400 bg-transparent px-2 py-2 text-gray-900 focus:outline-none focus:border-teal-600 resize-none" />
          </div>
          {/* Country/Region */}
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1 uppercase tracking-wide">Country/Region</label>
            <select className="block w-full border-b border-gray-400 bg-transparent px-2 py-2 text-gray-900 focus:outline-none focus:border-teal-600 appearance-none">
              <option>Nepal</option>
              <option>United States</option>
              <option>India</option>
              <option>Other</option>
            </select>
          </div>
          {/* Send Button */}
          <div className="col-span-2 flex justify-end mt-2">
            <button
              type="submit"
              className="bg-teal-600 text-white px-8 py-2 uppercase tracking-wider font-semibold border-0 shadow-none hover:bg-teal-700 transition"
              style={{ borderRadius: 0 }}
            >
              SEND
            </button>
          </div>
        </form>
        <p className="text-xs text-gray-400 mt-6 text-center">
          By submitting this form I acknowledge my acceptance of the <a href="#" className="text-teal-600 underline">privacy policy</a>.
        </p>
      </div>
    </div>
    </>
  );
}