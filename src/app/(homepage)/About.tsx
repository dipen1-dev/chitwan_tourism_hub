import React from 'react';

const About = () => {
  return (
    <section className="w-full bg-white py-0 px-4 md:px-20">
      <div className="max-w-[1300px] mx-auto flex flex-col lg:flex-row items-stretch">
        {/* Image */}
        <div className="lg:w-[33.333%] w-full flex-shrink-0">
          <img
            src="/assets/Grey Modern Professional Business Project Presentation(7).png"
            alt="Chitwan Tourism Hub"
            className="w-full h-full  min-h-[340px]"
            loading="lazy"
          />
        </div>
        {/* Content */}
        <div className="lg:w-[66.666%] w-full flex flex-col justify-center px-0 md:px-8 py-8">
          <div className="mb-6">
            <h1 className="text-5xl font-normal leading-tight mb-2">Chitwan Tourism Hub</h1>
            <div className="text-xl text-gray-600 mb-6">Tourism Resort</div>
          </div>
          <div className="text-gray-800 text-justify columns-1 md:columns-2 gap-8 mb-6 leading-relaxed text-base">
            Located just eight kilometers ahead of Chanauli Malpot at Dibyanagar Ghandruk Chowk, Chitwan, this visionary project spans 20 bighas of prime land with future expansion plans beyond 50 bighas. The project was initiated two years ago with the goal of establishing Nepal's first Hotel Resort & Farmhouse City for both domestic and international tourism. Our visionary project will create thousands of job opportunities in hospitality, construction, and tourism sectors, significantly boosting Chitwan's local economy.
            <span>
              <a
                href="https://www.songsaa.com/en/villas"
                target="_blank"
                rel="noopener"
                className="underline text-blue-600"
              >
                villas
              </a>
            </span>
            , heavenly{' '}
            <span>
              <a
                href="https://www.songsaa.com/en/wellness"
                target="_blank"
                rel="noopener"
                className="underline text-blue-600"
              >
                spa
              </a>
            </span>{' '}
            Located just eight kilometers ahead of Chanauli Malpot at Dibyanagar Ghandruk Chowk, Chitwan, this visionary project spans 20 bighas of prime land with future expansion plans beyond 50 bighas. 
            <b className="block mt-4 font-bold">#TRUECAMBODIAN</b>
          </div>
          <div className="flex">
            <a
              href="/en/about"
              className="border border-gray-800 px-6 py-2 text-gray-900 hover:bg-gray-100 transition font-normal text-base flex items-center gap-2"
              style={{ boxShadow: 'none', borderRadius: 0, minWidth: 0 }}
            >
              DISCOVER MORE <span className="text-lg">&#8594;</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;