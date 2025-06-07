'use client'
import { useState } from 'react';
import Image from "next/image";

const villas = [
	{
		title: 'One Bed Jungle Villas',
		subtitle: 'lush jungle retreat',
		price: '$2,049',
		desc: 'Cozy one-bedroom villa nestled in the heart of the jungle with private deck and plunge pool.',
		img: 'https://source.unsplash.com/collection/190727/1600x900?sig=2'
	},
	{
		title: 'Ocean View Villas',
		subtitle: 'panoramic sea vistas',
		price: '$2,599',
		desc: 'Wake up to sweeping ocean views from your private infinity pool and spacious terrace.',
		img: 'https://source.unsplash.com/collection/190727/1600x900?sig=3'
	},
	{
		title: 'One Bed Overwater Villas',
		subtitle: 'direct water access',
		price: '$3,299',
		desc: 'Step straight into the lagoon from your overwater villa with glass floor panels.',
		img: 'https://source.unsplash.com/collection/190727/1600x900?sig=4'
	},
	{
		title: 'Two Bed Jungle Villas',
		subtitle: 'breathtaking island and ocean views...',
		price: '$3,059',
		desc: 'Our two-bedroom Jungle Villas are big enough to turn cartwheels in, with more than 300 square metres of luxurious living space...',
		img: 'https://source.unsplash.com/collection/190727/1600x900?sig=1'
	},
	{
		title: 'Two Bed Overwater Villas',
		subtitle: 'ultimate water experience',
		price: '$4,499',
		desc: 'Spacious overwater villa with separate living area and panoramic lagoon views.',
		img: 'https://source.unsplash.com/collection/190727/1600x900?sig=5'
	},
	{
		title: 'Royal Villa',
		subtitle: 'luxury redefined',
		price: '$9,999',
		desc: 'Palatial villa with private chef, butler, and personal infinity pool.',
		img: 'https://source.unsplash.com/collection/190727/1600x900?sig=6'
	}
];

export default function VillaSlider() {
	const [currentIndex, setCurrentIndex] = useState(3);
	const curr = villas[currentIndex];

	const prevSlide = () => setCurrentIndex((i) => (i - 1 + villas.length) % villas.length);
	const nextSlide = () => setCurrentIndex((i) => (i + 1) % villas.length);

	return (
		<div className="flex h-screen overflow-hidden">
			{/* Slider Image */}
			<div className="relative w-3/5">
				<div
					className="h-full bg-cover bg-center transition-all duration-500"
					style={{ backgroundImage: `url('${curr.img}')` }}
				/>
				<button
					onClick={prevSlide}
					className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white text-3xl"
				>
					&#10094;
				</button>
				<button
					onClick={nextSlide}
					className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white text-3xl"
				>
					&#10095;
				</button>
			</div>

			{/* Content */}
			<div className="relative w-2/5 bg-white bg-opacity-90 p-8 flex flex-col">
				<h1 className="text-3xl font-semibold mb-2">{curr.title}</h1>
				<p className="text-lg text-gray-600 mb-4">{curr.subtitle}</p>
				<div className="flex items-center mb-4">
					<span className="bg-teal-500 text-white px-4 py-2 rounded mr-4">FROM {curr.price}</span>
					<button className="bg-teal-500 text-white px-6 py-2 rounded">BOOK THIS VILLA</button>
				</div>
				<p className="text-gray-800 leading-relaxed mb-4">{curr.desc}</p>
				<button className="bg-gray-700 text-white px-6 py-2 rounded mb-4">READ MORE</button>
				<a href="#" className="mt-auto text-teal-600 font-bold">AMENITIES +</a>

				{/* Nav */}
				<nav className="absolute right-[-190px] top-1/2 transform -translate-y-1/2">
					<ul>
						{villas.map((villa, idx) => (
							<li
								key={idx}
								onClick={() => setCurrentIndex(idx)}
								className={`mb-4 flex items-center cursor-pointer ${
									idx === currentIndex ? 'text-teal-600 font-bold' : 'text-gray-400'
								}`}
							>
								<span className="w-2 h-2 rounded-full mr-2 bg-current"></span>
								{villa.title}
							</li>
						))}
					</ul>
				</nav>
			</div>

			{/* Background Image for Property Page */}
			<div className="absolute inset-0 -z-10">
				<Image
					src="https://picsum.photos/id/1018/1200/800"
					alt="Jungle Villa"
					fill
					className="object-cover"
					priority
					unoptimized
				/>
				<div className="absolute inset-0 bg-black/30" />
			</div>
		</div>
	);
}