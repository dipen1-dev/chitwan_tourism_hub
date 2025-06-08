'use client'

import Navbar from "@/component/Navbar";

export default function AboutPage() {
  return (
    <>
    <Navbar />
    <section className="mt-16 bg-gray-50 min-h-screen flex flex-col items-center py-16 px-4">
      <div className="max-w-5xl w-full">
        <h1 className="text-4xl font-semibold text-gray-900 mb-4 tracking-tight">About Us</h1>
        <p className="text-lg text-gray-700 mb-8 leading-relaxed">
          Located just eight kilometers ahead of Chanauli Malpot at Dibyanagar Ghandruk Chowk, Chitwan, this visionary project spans <span className="font-semibold text-teal-700">20 bighas</span> of prime land, with future expansion plans beyond <span className="font-semibold text-teal-700">50 bighas</span>. Initiated two years ago, our goal is to establish Nepal’s first <span className="font-semibold">Hotel Resort &amp; Farmhouse City</span> for both domestic and international tourism.
        </p>
        <div className="bg-white border-l-4 border-teal-600 p-6 shadow-sm mb-10">
          <p className="text-gray-800 text-lg">
            Our visionary project will create <span className="font-semibold text-teal-700">thousands of job opportunities</span> in hospitality, construction, and tourism sectors, significantly boosting Chitwan’s local economy.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-10">
          <div>
            <img src="/assets/entrance.jpg" alt="Grand Entrance" className="w-full h-56 object-cover border-b-4 border-teal-600" />
            <h3 className="text-xl font-semibold mt-4 mb-2 text-gray-900">Grand Entrance</h3>
            <p className="text-gray-600">A 20ft-high entrance gate with heavy doors, exuding a royal welcome.</p>
          </div>
          <div>
            <img src="/assets/infrastructure.jpg" alt="Infrastructure" className="w-full h-56 object-cover border-b-4 border-teal-600" />
            <h3 className="text-xl font-semibold mt-4 mb-2 text-gray-900">World-Class Infrastructure</h3>
            <p className="text-gray-600">26ft wide entry road with pedestrian walkways, paved pathways, and blacktop-pitched roads. 20ft-wide branch roads ensure smooth internal connectivity.</p>
          </div>
          <div>
            <img src="/assets/landscaping.jpg" alt="Landscaping" className="w-full h-56 object-cover border-b-4 border-teal-600" />
            <h3 className="text-xl font-semibold mt-4 mb-2 text-gray-900">Exquisite Landscaping</h3>
            <p className="text-gray-600">Beautifully designed gardens, diverse flowers, fruit trees, and elegant palm trees line the land plots.</p>
          </div>
          <div>
            <img src="/assets/compound.jpg" alt="Exclusive Compound" className="w-full h-56 object-cover border-b-4 border-teal-600" />
            <h3 className="text-xl font-semibold mt-4 mb-2 text-gray-900">Exclusive Compound</h3>
            <p className="text-gray-600">The entire area is secured with a boundary wall, ensuring safety and exclusivity for all residents and guests.</p>
          </div>
        </div>
        <div className="flex flex-col md:flex-row items-center gap-8 mb-10">
          <img src="/assets/statue.jpg" alt="Guru Padmasambhava Statue" className="w-full md:w-1/2 h-64 object-cover border-b-4 border-teal-600" />
          <div>
            <h3 className="text-xl font-semibold mb-2 text-gray-900">A Sacred Welcome</h3>
            <p className="text-gray-600">
              A magnificent 30ft-high statue of Guru Padmasambhava (also revered as Shiva by Hindus) stands at the entrance, blessing every visitor.
            </p>
          </div>
        </div>
      </div>
    </section>
    </>
  );
}