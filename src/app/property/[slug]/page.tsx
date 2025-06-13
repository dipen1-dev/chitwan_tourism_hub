'use client'
import Navbar from '@/component/Navbar';
import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';

const properties = [
	{
		title: '3 BHK',
		subtitle: 'More than a home - it’s a lifestyle',
		price: '$1,024',
		desc: 'This 3 BHK has GROUND FLOOR PLAN Total Area- 964.00 sq.ft. Total Built up area-1855.00 sq.ft & FIRST FLOOR PLAN Total Area- 891.00sq.ft.',
		img: '/assets/Grey Modern Professional Business Project Presentation(1).png'
	},
	{
		title: '4 BHK',
		subtitle: 'More than a home - it’s a lifestyle',
		price: '$1,299',
		desc: 'This 4 BHK has GROUND FLOOR PLAN Total Area- 1348.45sq.ft. Total Built up area-2301.56 sq.ft and FIRST FLOOR PLAN Total Area- 953.11sq.ft.',
		img: '/assets/Grey Modern Professional Business Project Presentation(2).png'
	},
	{
		title: '5 BHK',
		subtitle: 'More than a home - it’s a lifestyle',
		price: '$ 1000',
		desc: 'Experience luxury living in our 5 BHK villa, ROUND FLOOR PLAN Total Area- 1445.00 sq.ft. Total Built up area-2733.00 sq.ft. FIRST FLOOR PLANTotal Area- 1288.00sq.ft.',
		img: '/assets/Grey Modern Professional Business Project Presentation(3).png'
	},
];

const slugToIndex: Record<string, number> = {
	'3bhk': 0,
	'4bhk': 1,
	'5bhk': 2,
};

export default function PropertySlider() {
	const { slug } = useParams();
	const router = useRouter();

	const initialIndex = slug && typeof slug === 'string' && slugToIndex[slug.toLowerCase()] !== undefined
		? slugToIndex[slug.toLowerCase()]
		: 0;

	const [currentIndex, setCurrentIndex] = useState(initialIndex);

	// Update currentIndex if slug changes (e.g., via navigation)
	useEffect(() => {
		if (slug && typeof slug === 'string' && slugToIndex[slug.toLowerCase()] !== undefined) {
			setCurrentIndex(slugToIndex[slug.toLowerCase()]);
		}
	}, [slug]);

	const curr = properties[currentIndex];

	const prevSlide = () => setCurrentIndex((i) => (i - 1 + properties.length) % properties.length);
	const nextSlide = () => setCurrentIndex((i) => (i + 1) % properties.length);

	return (
		<>
		<Navbar/>
		{/* Desktop */}
		<div className="hidden max-w-7xl m-auto md:flex mt-16 h-screen relative bg-white">
			{/* Navigation - Left */}
			<nav className="w-1/8 bg-white/80 flex flex-col justify-center items-end pr-8 z-10">
				<ul className="space-y-12">
					{properties.map((villa, idx) => (
						<li
							key={idx}
							onClick={() => setCurrentIndex(idx)}
							className={`cursor-pointer text-right transition-all duration-200 ${
								idx === currentIndex
									? 'text-teal-600 font-medium text-base border-r-4 border-teal-600 pr-3'
									: 'text-gray-400 text-base pr-3'
							}`}
						>
							{villa.title}
						</li>
					))}
				</ul>
			</nav>
			{/* Slider Image - Center */}
			<div className="relative w-3/5 flex items-center justify-center">
				<img
					src={curr.img}
					alt={curr.title}
					className="w-full h-full"
					style={{ minHeight: '100vh' }}
					draggable={true}
					loading="lazy"
				/>
				<div className="absolute inset-0 via-transparent to-transparent pointer-events-none" />
				{/* Slider Controls */}
				<button
					onClick={prevSlide}
					className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white text-2xl bg-black/20 hover:bg-black/40 w-10 h-10 flex items-center justify-center z-20 transition-all shadow-sm"
					aria-label="Previous"
				>
					&#10094;
				</button>
				<button
					onClick={nextSlide}
					className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white text-2xl bg-black/20 hover:bg-black/40 w-10 h-10 flex items-center justify-center z-20 transition-all shadow-sm"
					aria-label="Next"
				>
					&#10095;
				</button>
			</div>
			{/* Content - Right */}
			<div className="relative w-2/5 flex flex-col justify-center items-center z-10">
				<div className="bg-white/70 rounded-lg p-10 mx-8 flex flex-col items-center max-h-[90vh] overflow-auto">
					<h1 className="text-3xl font-semibold mb-2 text-gray-800 text-center">{curr.title}</h1>
					<p className="text-lg text-gray-600 mb-6 text-center">{curr.subtitle}</p>
					<div className="flex items-center mb-6 w-full justify-center">
						<button
							onClick={() => router.push('/contact')}
							className="flex items-center bg-teal-600 hover:bg-teal-700 transition px-6 py-2 text-white font-medium text-base w-full max-w-xs shadow-none rounded-none"
						>
							<div className="flex flex-col items-start pr-4">
								<span className="text-xs text-white/70 font-normal leading-none mb-0.5">FROM</span>
								<span className="text-lg font-semibold leading-none">{curr.price}</span>
							</div>
							<div className="h-8 border-l border-white/40 mx-4"></div>
							<span className="flex-1 text-left font-medium">Book Today(Negotiable)</span>
							<span className="ml-2 text-lg font-light">&#8594;</span>
						</button>
					</div>
					<p className="text-gray-800 leading-relaxed mb-6 text-center">{curr.desc}</p>
					<button
						className="w-full bg-gray-500 text-white py-2 text-base font-medium tracking-wide mb-4 shadow-none rounded-none hover:bg-gray-600 transition"
						onClick={() => router.push('/property/3bhk')}
					>
						CONTACT
					</button>
				</div>
			</div>
		</div>
		{/* Mobile & Tablet */}
		<div className="md:hidden flex flex-col min-h-screen pt-20 bg-white">
			<div className="w-full flex flex-col items-center">
				<div className="relative w-full">
					<img
						src={curr.img}
						alt={curr.title}
						className="w-full h-56 object-cover"
						draggable={true}
						loading="lazy"
					/>
					{/* Arrows */}
					<button
						onClick={prevSlide}
						className="absolute left-2 top-1/2 transform -translate-y-1/2 text-gray-700 text-2xl bg-white/80 hover:bg-teal-100 w-8 h-8 flex items-center justify-center z-20 transition-all shadow"
						aria-label="Previous"
					>
						&#10094;
					</button>
					<button
						onClick={nextSlide}
						className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-700 text-2xl bg-white/80 hover:bg-teal-100 w-8 h-8 flex items-center justify-center z-20 transition-all shadow"
						aria-label="Next"
					>
						&#10095;
					</button>
				</div>
				<div className="w-full flex flex-col items-center px-4 py-8">
					<h1 className="text-2xl font-semibold mb-2 text-gray-800 text-center">{curr.title}</h1>
					<p className="text-base text-gray-600 mb-4 text-center">{curr.subtitle}</p>
					<div className="flex items-center mb-6 w-full justify-center">
						<button
							onClick={() => router.push('/contact')}
							className="flex items-center bg-teal-600 hover:bg-teal-700 transition px-6 py-2 text-white font-medium text-base max-w-xs shadow-none rounded-none"
							style={{ width: "auto" }}
						>
							<div className="flex flex-col items-start pr-4">
								<span className="text-xs text-white/70 font-normal leading-none mb-0.5">FROM</span>
								<span className="text-lg font-semibold leading-none">{curr.price}</span>
							</div>
							<div className="h-8 border-l border-white/40 mx-4"></div>
							<span className="flex-1 text-left font-medium">Book Today(Negotiable)</span>
							<span className="ml-2 text-lg font-light">&#8594;</span>
						</button>
					</div>
					<p className="text-gray-800 leading-relaxed mb-6 text-center">{curr.desc}</p>
					<button
						className="w-60 bg-gray-500 text-white py-2 text-base font-medium tracking-wide mb-4 shadow-none rounded-none hover:bg-gray-600 transition"
						onClick={() => router.push('/contact')}
					>
						CONTACT
					</button>
				</div>
			</div>
		</div>
		</>
	);
}