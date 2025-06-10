import React from "react";

const services = [
	{
		title: "Wide Roads & Connectivity",
		image: "/assets/WhatsApp Image 2025-06-02 at 8.02.58 PM.jpeg",
		button: "Explore",
	},
	{
		title: "Luxury Properties",
		image: "/assets/WhatsApp Image 2025-06-02 at 8.03.02 PM (1).jpeg",
		button: "Discover",
	},
	{
		title: "Urban Amenities",
		image: "/assets/WhatsApp Image 2025-06-02 at 8.03.01 PM (2).jpeg",
		button: "Read More",
	},
];

export default function Services() {
	return (
		<div className="w-full py-8 px-4 bg-gray-50">
			<div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
				{services.map((service, idx) => (
					<div
						key={idx}
						className="relative group overflow-hidden shadow-lg bg-white"
					>
						<img
							src={service.image}
							alt={service.title}
							className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105"
						/>
						{/* Always show title at bottom */}
						<div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/70 to-transparent">
							<div className="text-white text-lg font-semibold text-center drop-shadow">
								{service.title}
							</div>
						</div>
					</div>
				))}
			</div>
		</div>
	);
}