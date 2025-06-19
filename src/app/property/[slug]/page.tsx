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
			<Navbar />
			{/* Desktop */}
			<div className="hidden max-w-7xl m-auto md:flex flex-col  h-screen relative bg-gradient-to-br from-white via-slate-50 to-teal-50 shadow-md rounded-3xl overflow-hidden border border-slate-200">
				<div className="flex flex-1">
					{/* Navigation - Left */}
					<nav className="w-1/6 bg-white/90 flex flex-col justify-center items-end pr-8 z-10 border-r border-slate-100">
						<ul className="space-y-8">
							{properties.map((villa, idx) => (
								<li
									key={idx}
									onClick={() => setCurrentIndex(idx)}
									className={`cursor-pointer text-right transition-all duration-200 px-3 py-2 rounded-l-xl ${
										idx === currentIndex
											? 'text-teal-700 font-bold text-lg bg-gradient-to-r from-teal-50 to-white border-r-4 border-teal-600'
											: 'text-gray-400 text-base hover:text-teal-600 hover:bg-teal-50'
									}`}
								>
									{villa.title}
								</li>
							))}
						</ul>
					</nav>
					{/* Slider Image - Center */}
					<div className="relative w-3/5 flex items-center justify-center bg-gradient-to-br from-teal-50 via-white to-slate-100">
						<div className="relative w-full h-[80vh] flex items-center justify-center">
							<div className="absolute inset-0 bg-gradient-to-t from-teal-100/40 via-transparent to-transparent pointer-events-none rounded-2xl" />
							<a
								href={curr.img}
								target="_blank"
								rel="noopener noreferrer"
								tabIndex={-1}
								className="block w-full h-full"
								style={{ maxHeight: '75vh' }}
							>
								<img
									src={curr.img}
									alt={curr.title}
									className="rounded-2xl object-contain w-full h-full transition-all duration-500 border-2 border-white cursor-zoom-in"
									style={{ maxHeight: '75vh', background: 'rgba(255,255,255,0.7)' }}
									draggable={true}
									loading="lazy"
								/>
							</a>
							{/* Slider Controls */}
							<button
								onClick={prevSlide}
								className="absolute left-4 top-1/2 -translate-y-1/2 text-teal-700 text-3xl bg-white/90 hover:bg-teal-200 w-12 h-12 flex items-center justify-center z-20 transition-all rounded-full border border-slate-200"
								aria-label="Previous"
							>
								&#10094;
							</button>
							<button
								onClick={nextSlide}
								className="absolute right-4 top-1/2 -translate-y-1/2 text-teal-700 text-3xl bg-white/90 hover:bg-teal-200 w-12 h-12 flex items-center justify-center z-20 transition-all rounded-full border border-slate-200"
								aria-label="Next"
							>
								&#10095;
							</button>
						</div>
						{/* Slide indicators */}
						<div className="absolute bottom-7 left-1/2 -translate-x-1/2 flex space-x-2">
							{properties.map((_, idx) => (
								<span
									key={idx}
									className={`w-3 h-3 rounded-full transition-all duration-200 ${
										idx === currentIndex
											? 'bg-teal-600 shadow-lg scale-110'
											: 'bg-teal-200'
									}`}
								/>
							))}
						</div>
					</div>
					{/* Content - Right */}
					<div className="relative w-2/5 flex flex-col justify-center items-center z-10">
						<div className="bg-white/95 rounded-2xl p-12 mx-8 flex flex-col items-center max-h-[90vh] overflow-auto border border-slate-100">
							<h1 className="text-4xl font-extrabold mb-2 text-teal-700 text-center drop-shadow-sm tracking-tight">{curr.title}</h1>
							<p className="text-lg text-gray-500 mb-6 text-center italic">{curr.subtitle}</p>
							<div className="flex items-center mb-6 w-full justify-center">
								<button
									onClick={() => router.push('/contact')}
									className="flex items-center bg-gradient-to-r from-teal-600 to-teal-400 hover:from-teal-700 hover:to-teal-500 transition px-8 py-3 text-white font-semibold text-lg w-full max-w-xs shadow-xl rounded-full"
								>
									<div className="flex flex-col items-start pr-4">
										<span className="text-xs text-white/70 font-normal leading-none mb-0.5">FROM</span>
										<span className="text-xl font-bold leading-none">{curr.price}</span>
									</div>
									<div className="h-8 border-l border-white/40 mx-4"></div>
									<span className="flex-1 text-left font-medium">Book Today (Negotiable)</span>
									<span className="ml-2 text-2xl font-light">&#8594;</span>
								</button>
							</div>
							<p className="text-gray-700 leading-relaxed mb-6 text-center">{curr.desc}</p>
							<button
								className="w-full bg-gradient-to-r from-teal-600 to-teal-500 text-white py-3 text-lg font-semibold tracking-wide mb-2 shadow-xl rounded-full hover:from-teal-700 hover:to-teal-600 transition"
								onClick={() => router.push('/contact')}
							>
								Contact Now
							</button>
						</div>
					</div>
				</div>
			</div>
			{/* Mobile & Tablet */}
			<div className="md:hidden flex flex-col min-h-screen pt-20 bg-gradient-to-b from-white via-slate-50 to-teal-100">
				<div className="w-full flex flex-col items-center">
					<div className="relative w-full">
						<a
							href={curr.img}
							target="_blank"
							rel="noopener noreferrer"
							tabIndex={-1}
							className="block w-full"
						>
							<img
								src={curr.img}
								alt={curr.title}
								className="w-full h-56 object-cover rounded-b-3xl shadow-xl border-b-2 border-white cursor-zoom-in"
								draggable={true}
								loading="lazy"
							/>
						</a>
						{/* Arrows */}
						<button
							onClick={prevSlide}
							className="absolute left-2 top-1/2 -translate-y-1/2 text-teal-700 text-2xl bg-white/90 hover:bg-teal-100 w-10 h-10 flex items-center justify-center z-20 transition-all shadow rounded-full border border-slate-200"
							aria-label="Previous"
						>
							&#10094;
						</button>
						<button
							onClick={nextSlide}
							className="absolute right-2 top-1/2 -translate-y-1/2 text-teal-700 text-2xl bg-white/90 hover:bg-teal-100 w-10 h-10 flex items-center justify-center z-20 transition-all shadow rounded-full border border-slate-200"
							aria-label="Next"
						>
							&#10095;
						</button>
						{/* Slide indicators */}
						<div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex space-x-2">
							{properties.map((_, idx) => (
								<span
									key={idx}
									className={`w-2.5 h-2.5 rounded-full transition-all duration-200 ${
										idx === currentIndex
											? 'bg-teal-600 shadow scale-110'
											: 'bg-teal-200'
									}`}
								/>
							))}
						</div>
					</div>
					<div className="w-full flex flex-col items-center px-4 py-8">
						<h1 className="text-2xl font-bold mb-2 text-teal-700 text-center tracking-tight">{curr.title}</h1>
						<p className="text-base text-gray-500 mb-4 text-center italic">{curr.subtitle}</p>
						<div className="flex items-center mb-6 w-full justify-center">
							<button
								onClick={() => router.push('/contact')}
								className="flex items-center bg-gradient-to-r from-teal-600 to-teal-400 hover:from-teal-700 hover:to-teal-500 transition px-6 py-2 text-white font-semibold text-base max-w-xs shadow-xl rounded-full"
								style={{ width: "auto" }}
							>
								<div className="flex flex-col items-start pr-4">
									<span className="text-xs text-white/70 font-normal leading-none mb-0.5">FROM</span>
									<span className="text-lg font-bold leading-none">{curr.price}</span>
								</div>
								<div className="h-8 border-l border-white/40 mx-4"></div>
								<span className="flex-1 text-left font-medium">Book Today (Negotiable)</span>
								<span className="ml-2 text-lg font-light">&#8594;</span>
							</button>
						</div>
						<p className="text-gray-700 leading-relaxed mb-6 text-center">{curr.desc}</p>
						<button
							className="w-60 bg-gradient-to-r from-teal-600 to-teal-500 text-white py-2 text-base font-semibold tracking-wide mb-4 shadow-xl rounded-full hover:from-teal-700 hover:to-teal-600 transition"
							onClick={() => router.push('/contact')}
						>
							Contact Now
						</button>
					</div>
				</div>
			</div>
		</>
	);
}