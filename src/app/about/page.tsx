'use client'

import Navbar from "@/component/Navbar";

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <section className="mt-16 bg-gray-50 min-h-screen flex flex-col items-center py-16 px-4">
        <div className="max-w-5xl w-full">
          <h1 className="text-4xl font-semibold text-gray-900 mb-4 tracking-tight">About Us</h1>
          <p className="text-lg text-gray-700 mb-6 leading-relaxed">
            <b>Chitwan Tourism Hub Pvt Ltd</b> is a newly formed land development company with a vision to build the first combined land development project in Chitwan, integrating newly built houses for both residential and commercial purposes. This visionary project spans <span className="font-semibold text-teal-700">20 bighas</span> of prime land, with future expansion plans beyond <span className="font-semibold text-teal-700">50 bighas</span>.
          </p>
          <p className="text-lg text-gray-700 mb-6 leading-relaxed">
            Initiated two years ago, our goal is to establish Nepal’s first <span className="font-semibold">Hotel Resort &amp; Farmhouse City</span> for both domestic and international tourism. Our visionary project will create <span className="font-semibold text-teal-700">thousands of job opportunities</span> in hospitality, construction, and tourism sectors, significantly boosting Chitwan’s local economy.
          </p>
          <div className="bg-white border-l-4 border-teal-600 p-6 shadow-sm mb-10">
            <p className="text-gray-800 text-lg">
              We are committed to sustainable development and community upliftment, ensuring long-term benefits for the region and its people.
            </p>
          </div>
          {/* <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-10">
            <div>
              <h3 className="text-xl font-semibold mt-4 mb-2 text-gray-900">Grand Entrance</h3>
              <p className="text-gray-600">A 20ft-high entrance gate with heavy doors, exuding a royal welcome.</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold mt-4 mb-2 text-gray-900">World-Class Infrastructure</h3>
              <p className="text-gray-600">26ft wide entry road with pedestrian walkways, paved pathways, and blacktop-pitched roads. 20ft-wide branch roads ensure smooth internal connectivity.</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold mt-4 mb-2 text-gray-900">Exquisite Landscaping</h3>
              <p className="text-gray-600">Beautifully designed gardens, diverse flowers, fruit trees, and elegant palm trees line the land plots.</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold mt-4 mb-2 text-gray-900">Exclusive Compound</h3>
              <p className="text-gray-600">The entire area is secured with a boundary wall, ensuring safety and exclusivity for all residents and guests.</p>
            </div>
          </div> */}
          <div className="flex flex-col md:flex-row items-center gap-8 mb-10">
            <div>
              <h3 className="text-xl font-semibold mb-2 text-gray-900">A Sacred Welcome</h3>
              <p className="text-gray-600">
                A magnificent 30ft-high statue of Guru Padmasambhava (also revered as Shiva by Hindus) stands at the entrance, blessing every visitor.
              </p>
            </div>
          </div>
          {/* Chairman/Founder Section */}
            <div className="bg-white rounded-lg shadow-md p-8 mt-12 flex flex-col md:flex-row items-center gap-8">
              <img
              src="/assets/harka-bahadur-tamang.jpeg"
              alt="Chairman Harka Bahadur Tamang"
              className="w-64 h-80 rounded-lg object-cover border-4 border-teal-600 shadow-md mb-6 md:mb-0"
              />
              <div>
              <h2 className="text-2xl font-semibold mb-4 text-teal-700">Chairman / Founder</h2>
              <p className="text-gray-800 text-lg mb-2">
                <b>Harka Bahadur Tamang</b> (Chairman) was born in Nuwakot district. Mr. Tamang brings over <b>40 years</b> of expertise in real estate, land infrastructure, and sustainable development, making him a leading figure in Nepal’s real estate sector.
              </p>
              <p className="text-gray-800 text-lg mb-2">
                His projects have provided land to thousands of people for businesses and dream homes, many of which have stood the test of time for over four decades. Mr. Tamang owns stone mines spread across <b>500 ropanis</b> and a block factory.
              </p>
              <p className="text-gray-800 text-lg mb-2">
                He is deeply committed to giving back to society through community development projects and hydropower investments. His work in renewable energy aims to bring long-term benefits to local communities by providing access to sustainable power sources.
              </p>
              <p className="text-gray-800 text-lg">
                His diversified portfolio includes: co-ownership of stone mines, hydropower investments, community development initiatives, and more.
              </p>
              </div>
            </div>
        </div>
      </section>
    </>
  );
}