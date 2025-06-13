import React from "react";

const packages = [
  {
    title: "3 BHK - Offer Available",
    img: "/assets/Grey Modern Professional Business Project Presentation(1).png",
    link: "/property/3bhk",
    slug: "3bhk",
  },
  {
    title: "Luxury 4 BHK",
    img: "/assets/Grey Modern Professional Business Project Presentation(2).png",
    link: "/property/4bhk",
    slug: "4bhk",
  },
  {
    title: "5 BHK - Exclusive Offer",
    img: "/assets/Grey Modern Professional Business Project Presentation(3).png",
    link: "/property/5bhk",
    slug: "5bhk",
  },
];

export default function Gallery() {
	return (
		<section className="w-full max-w-7xl mx-auto ">
			<div className="grid grid-cols-1 md:grid-cols-2 grid-rows-2 w-full h-[120vw] min-h-[800px] max-h-[1200px]">
				{/* Top Left */}
				<div className="relative h-full w-full group overflow-hidden">
					<img
						src="/assets/Grey Modern Professional Business Project Presentation(1).png"
						alt="One Bed Jungle Villas"
						className="w-full h-full transition-transform duration-500 ease-in-out group-hover:scale-105"
						draggable={false}
					/>
					{/* Overlay Content */}
					<div className="absolute bottom-0 left-0 w-full p-8 bg-gradient-to-t from-black/60 via-black/10 to-transparent flex flex-col items-start">
						<div className="text-white text-2xl md:text-3xl font-semibold mb-1">
							Luxurious 3 BHK
						</div>
						<div className="text-white text-lg font-light mb-4 opacity-90">
							views that stretch for miles...
						</div>
						<div className="flex items-end gap-4 w-full">
							<div className="text-white text-lg font-light flex flex-col">
								<span className="text-xs font-normal opacity-80 mb-0.5">
									from
								</span>
								<span className="text-2xl font-semibold">$1,024</span>
							</div>
							<a
								href="/property/3bhk"
								className="px-7 py-2 bg-teal-600 text-white font-medium tracking-wide"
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
									minWidth: "120px",
								}}
							>
								BOOK THIS 3 BHK
							</a>
						</div>
					</div>
				</div>
				{/* Top Right */}
				<div className="relative h-full w-full group overflow-hidden">
					<img
						src="/assets/WhatsApp Image 2025-06-02 at 8.03.01 PM (2).jpeg"
						alt="View All Villas"
						className="w-full h-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-105"
						draggable={false}
					/>
					{/* Overlay Content */}
					<div className="absolute bottom-0 right-0 w-full p-8 flex justify-end bg-gradient-to-t from-black/40 via-transparent to-transparent">
						<a
							href="/property/3bhk"
							className="text-white text-base font-light tracking-wide underline underline-offset-4 hover:text-green-200 transition"
						>
							VIEW ALL <span className="font-bold">PROPERTY</span>
						</a>
					</div>
				</div>
				{/* Bottom Left */}
				<div className="relative h-full w-full group overflow-hidden">
					<img
						src="/assets/WhatsApp Image 2025-06-02 at 8.03.00 PM (1).jpeg"
						alt="Summer Getaway"
						className="w-full h-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-105"
						draggable={false}
					/>
					{/* Vertical Text */}
					<div className="absolute left-4 top-1/2 -translate-y-1/2 flex flex-col items-center select-none">
						<span className="text-white text-xs tracking-widest font-light opacity-90 rotate-[-90deg] whitespace-nowrap">
						<a href="/property/3bhk">
						
							VIEW ALL OFFERS
						</a>
						</span>
					</div>
				</div>
				{/* Bottom Right: Packages */}
				<div className="relative bg-white flex flex-col justify-center px-10 py-12 overflow-hidden">
					{/* Palm leaf overlay */}
					<div
						className="absolute inset-0 pointer-events-none z-0"
						style={{
							background:
								"url('https://www.transparenttextures.com/patterns/leaf.png') repeat",
							opacity: 0.08,
						}}
					/>
					<div className="relative z-10">
						<h4 className="text-gray-700 text-2xl font-light mb-1">
							Exclusive Chitwan Tourism Hub
						</h4>
						<h2 className="text-gray-900 text-3xl font-bold mb-8">
							INDULGENT PROPERTIES
						</h2>
						<ul className="space-y-8 mb-8">
							{packages.map((pkg, idx) => (
								<li key={idx} className="flex items-center gap-6">
									<img
										src={pkg.img}
										alt={pkg.title}
										className="w-28 h-20 object-cover"
										style={{ borderRadius: 0 }}
									/>
									<div>
										<div className="text-gray-800 text-xl font-normal mb-1">
											{pkg.title}
										</div>
										<a
      href={`/property/${pkg.slug}`} // Use a slug or id for each property
      className="text-teal-600 text-sm font-normal uppercase tracking-wide hover:underline"
      style={{ letterSpacing: "0.04em" }}
    //   onClick={e => e.stopPropagation()}
    >
											VIEW OFFER
										</a>
									</div>
								</li>
							))}
						</ul>
						<div className="text-right">
							<a
								href="/property/3bhk"
								className="text-gray-700 text-base uppercase tracking-wider hover:text-teal-700 font-normal"
								style={{ letterSpacing: "0.04em" }}
							>
								VIEW ALL <span className="font-bold">OFFERS</span>
							</a>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}