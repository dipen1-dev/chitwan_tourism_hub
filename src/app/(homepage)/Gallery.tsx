import React from "react";

const packages = [
	{
		title: "3 BHK - Offer Available",
		img: "/assets/Grey Modern Professional Business Project Presentation(1).png",
		link: "#",
	},
	{
		title: "Luxury 4 BHK",
		img: "/assets/Grey Modern Professional Business Project Presentation(2).png",
		// img: "/assets/WhatsApp Image 2025-06-02 at 8.03.02 PM (1).jpeg",
		link: "#",
	},
	{
		title: "5 BHK - Exclusive Offer",
		img: "/assets/Grey Modern Professional Business Project Presentation(3).png",
		link: "#",
	},
];

export default function Gallery() {
	return (
		<section className="w-full ">
			<div className="grid grid-cols-1 md:grid-cols-2 grid-rows-2 w-full h-[120vw] min-h-[800px] max-h-[1200px]">
				{/* Top Left */}
				<div className="relative h-full w-full">
					<img
						// src="/assets/WhatsApp Image 2025-06-02 at 8.02.59 PM.jpeg"
						src="/assets/Grey Modern Professional Business Project Presentation(1).png"
						alt="One Bed Jungle Villas"
						className="w-full h-full "
						draggable={false}
					/>
					{/* Vertical Text */}
					{/* <div className="absolute left-4 top-1/2 -translate-y-1/2 flex flex-col items-center select-none">
						<span className="text-white text-xs tracking-widest font-light opacity-90 rotate-[-90deg] whitespace-nowrap">
							THE VILLAS
						</span>
						<span className="text-white font-bold -mt-2">&#8595;</span>
					</div> */}
					{/* Overlay Content */}
					<div className="absolute bottom-0 left-0 w-full p-8 bg-gradient-to-t from-black/60 via-black/10 to-transparent">
						{/* <h2 className="text-teal-900 text-2xl md:text-3xl font-light mb-2">
							A Luxury 3 BHK
						</h2>
						<p className="text-white text-lg font-light mb-6 opacity-90">
							views that stretch for miles...
						</p> */}
						<div className="flex items-center gap-4">
							<div className="text-white text-2xl font-light">
								<span className="text-base font-normal mr-1">from</span>
								$1,024
							</div>
							<a
								href="/property"
								className="bg-green-600 hover:bg-green-700 text-white text-xs px-6 py-3 rounded transition font-medium"
							>
								BOOK THIS 3 BHK &rarr;
							</a>
						</div>
					</div>
				</div>
				{/* Top Right */}
				<div className="relative h-full w-full">
					<img
						// src="/assets/WhatsApp Image 2025-06-02 at 8.03.00 PM.jpeg"
						src="/assets/WhatsApp Image 2025-06-02 at 8.03.01 PM (2).jpeg"
						alt="View All Villas"
						className="w-full h-full object-cover"
						draggable={false}
					/>
					{/* Overlay Content */}
					<div className="absolute bottom-0 right-0 w-full p-8 flex justify-end bg-gradient-to-t from-black/40 via-transparent to-transparent">
						<a
							href="#"
							className="text-white text-base font-light tracking-wide underline underline-offset-4 hover:text-green-200 transition"
						>
							VIEW ALL <span className="font-bold">VILLAS</span>
						</a>
					</div>
				</div>
				{/* Bottom Left */}
				<div className="relative h-full w-full">
					<img
						src="/assets/WhatsApp Image 2025-06-02 at 8.03.00 PM (1).jpeg"
						alt="Summer Getaway"
						className="w-full h-full object-cover"
						draggable={false}
					/>
					{/* Vertical Text */}
					<div className="absolute left-4 top-1/2 -translate-y-1/2 flex flex-col items-center select-none">
						<span className="text-white text-xs tracking-widest font-light opacity-90 rotate-[-90deg] whitespace-nowrap">
						<a href="/property">
						
							VIEW ALL OFFERS
						</a>
						</span>
					</div>
				</div>
				{/* Bottom Right: Packages */}
				<div className="relative bg-white flex flex-col justify-center px-8 py-12 overflow-hidden">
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
						<h4 className="text-gray-700 text-xl md:text-2xl font-light mb-1">
							exclusive island resort
						</h4>
						<h2 className="text-gray-900 text-2xl md:text-3xl font-bold mb-6">
							INDULGENT PACKAGES
						</h2>
						<ul className="space-y-6 mb-8">
							{packages.map((pkg, idx) => (
								<li key={idx} className="flex items-center gap-4">
									<img
										src={pkg.img}
										alt={pkg.title}
										className="w-20 h-14 object-cover rounded-lg shadow"
									/>
									<div>
										<div className="text-gray-800 text-lg font-medium">
											{pkg.title}
										</div>
										<a
											href={pkg.link}
											className="text-green-600 text-xs font-semibold uppercase hover:underline"
										>
											VIEW OFFER
										</a>
									</div>
								</li>
							))}
						</ul>
						<div className="text-right">
							<a
								href="#"
								className="text-gray-700 text-sm uppercase tracking-wider hover:text-green-700"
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