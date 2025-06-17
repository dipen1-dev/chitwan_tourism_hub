'use client'

import Navbar from "@/component/Navbar";
import { useForm, ValidationError } from '@formspree/react';
import Link from "next/link";
import { useState } from "react";

export default function ContactForm() {
  const [state, handleSubmit] = useForm("mjkrobge");
  const [touched, setTouched] = useState<{[key: string]: boolean}>({});

  // Simple client-side validation for required fields
  const [errors, setErrors] = useState<{[key: string]: string}>({});

  const validate = (e: React.FormEvent<HTMLFormElement>) => {
    const form = e.currentTarget;
    const newErrors: {[key: string]: string} = {};

    if (!form.title.value) newErrors.title = "Title is required";
    if (!form.enquiry_type.value) newErrors.enquiry_type = "Nature of enquiry is required";
    if (!form.first_name.value.trim()) newErrors.first_name = "First name is required";
    if (!form.surname.value.trim()) newErrors.surname = "Surname is required";
    if (!form.email.value.trim()) newErrors.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.value)) newErrors.email = "Invalid email address";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLocalSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    if (!validate(e)) {
      e.preventDefault();
    } else {
      handleSubmit(e);
    }
  };

  return (
    <>
      <Navbar />
      <div className="mt-16 min-h-screen bg-gray-50 flex flex-col items-center py-12 px-4">
        <div className="w-full max-w-4xl">
          <h1 className="text-3xl font-semibold tracking-tight text-gray-900 mb-2">CONTACT</h1>
          <p className="text-gray-600 mb-1">Contact us by filling in the form below. We will get back to you as soon as possible.</p>
          <p className="text-xs text-gray-400 mb-8">* = mandatory field</p>
          {state.succeeded ? (
            <div className="flex flex-col items-center justify-center bg-white border border-teal-200 rounded-lg shadow-md p-10 my-12">
              <svg className="w-16 h-16 text-teal-500 mb-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
              <h2 className="text-2xl font-bold text-teal-700 mb-2">Thank you for contacting us!</h2>
              <p className="text-gray-700 mb-4 text-center">Your message has been received. You will be contacted soon.</p>
              <Link href="/" className="inline-block bg-teal-600 hover:bg-teal-700 text-white px-6 py-2 rounded transition font-semibold shadow">
                Go to Home
              </Link>
            </div>
          ) : (
            <form onSubmit={handleLocalSubmit} noValidate className="grid grid-cols-2 gap-x-8 gap-y-6 bg-white p-8 border border-gray-200 shadow-sm">
              {/* Title */}
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1 uppercase tracking-wide">Title*</label>
                <select
                  name="title"
                  required
                  className={`block w-full border-b ${errors.title ? "border-red-500" : "border-gray-400"} bg-transparent px-2 py-2 text-gray-900 focus:outline-none focus:border-teal-600 appearance-none`}
                  onBlur={() => setTouched(t => ({...t, title: true}))}
                >
                  <option value="">Please Select</option>
                  <option>Mr</option>
                  <option>Ms</option>
                  <option>Mrs</option>
                </select>
                {touched.title && errors.title && <span className="text-xs text-red-500">{errors.title}</span>}
              </div>
              {/* Nature of Enquiry */}
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1 uppercase tracking-wide">Nature of Enquiry*</label>
                <select
                  name="enquiry_type"
                  required
                  className={`block w-full border-b ${errors.enquiry_type ? "border-red-500" : "border-gray-400"} bg-transparent px-2 py-2 text-gray-900 focus:outline-none focus:border-teal-600 appearance-none`}
                  onBlur={() => setTouched(t => ({...t, enquiry_type: true}))}
                >
                  <option value="">Please Select</option>
                  <option>Booking</option>
                  <option>General</option>
                </select>
                {touched.enquiry_type && errors.enquiry_type && <span className="text-xs text-red-500">{errors.enquiry_type}</span>}
              </div>
              {/* First Name */}
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1 uppercase tracking-wide">First Name*</label>
                <input
                  name="first_name"
                  type="text"
                  required
                  className={`block w-full border-b ${errors.first_name ? "border-red-500" : "border-gray-400"} bg-transparent px-2 py-2 text-gray-900 focus:outline-none focus:border-teal-600`}
                  onBlur={() => setTouched(t => ({...t, first_name: true}))}
                />
                {touched.first_name && errors.first_name && <span className="text-xs text-red-500">{errors.first_name}</span>}
              </div>
              {/* How did you hear of us? */}
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1 uppercase tracking-wide">How did you hear of us?</label>
                <select name="referral" className="block w-full border-b border-gray-400 bg-transparent px-2 py-2 text-gray-900 focus:outline-none focus:border-teal-600 appearance-none">
                  <option>Please Select</option>
                  <option>Internet</option>
                  <option>Friend</option>
                  <option>Other</option>
                </select>
              </div>
              {/* Surname */}
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1 uppercase tracking-wide">Surname*</label>
                <input
                  name="surname"
                  type="text"
                  required
                  className={`block w-full border-b ${errors.surname ? "border-red-500" : "border-gray-400"} bg-transparent px-2 py-2 text-gray-900 focus:outline-none focus:border-teal-600`}
                  onBlur={() => setTouched(t => ({...t, surname: true}))}
                />
                {touched.surname && errors.surname && <span className="text-xs text-red-500">{errors.surname}</span>}
              </div>
              {/* Message */}
              <div className="row-span-2">
                <label className="block text-xs font-medium text-gray-700 mb-1 uppercase tracking-wide">Message</label>
                <textarea name="message" rows={5} className="block w-full border-b border-gray-400 bg-transparent px-2 py-2 text-gray-900 focus:outline-none focus:border-teal-600 resize-none" />
                <ValidationError prefix="Message" field="message" errors={state.errors} />
              </div>
              {/* Email */}
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1 uppercase tracking-wide">Email*</label>
                <input
                  name="email"
                  type="email"
                  required
                  className={`block w-full border-b ${errors.email ? "border-red-500" : "border-gray-400"} bg-transparent px-2 py-2 text-gray-900 focus:outline-none focus:border-teal-600`}
                  onBlur={() => setTouched(t => ({...t, email: true}))}
                />
                <ValidationError prefix="Email" field="email" errors={state.errors} />
                {touched.email && errors.email && <span className="text-xs text-red-500">{errors.email}</span>}
              </div>
              {/* Telephone */}
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1 uppercase tracking-wide">Telephone</label>
                <input name="telephone" type="text" className="block w-full border-b border-gray-400 bg-transparent px-2 py-2 text-gray-900 focus:outline-none focus:border-teal-600" />
              </div>
              {/* Address */}
              <div className="col-span-1">
                <label className="block text-xs font-medium text-gray-700 mb-1 uppercase tracking-wide">Address</label>
                <textarea name="address" rows={3} className="block w-full border-b border-gray-400 bg-transparent px-2 py-2 text-gray-900 focus:outline-none focus:border-teal-600 resize-none" />
              </div>
              {/* Country/Region */}
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1 uppercase tracking-wide">Country/Region</label>
                <select name="country" className="block w-full border-b border-gray-400 bg-transparent px-2 py-2 text-gray-900 focus:outline-none focus:border-teal-600 appearance-none">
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
                  disabled={state.submitting}
                  className="bg-teal-600 text-white px-8 py-2 uppercase tracking-wider font-semibold border-0 shadow-none hover:bg-teal-700 transition"
                  style={{ borderRadius: 0 }}
                >
                  SEND
                </button>
              </div>
            </form>
          )}
          <p className="text-xs text-gray-400 mt-6 text-center">
            By submitting this form I acknowledge my acceptance of the <a href="#" className="text-teal-600 underline">privacy policy</a>.
          </p>
        </div>
      </div>
    </>
  );
}