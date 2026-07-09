'use client';

import { useScroll, useTransform, motion, AnimatePresence, useMotionValueEvent } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export interface ParallaxImage {
	src: string;
	alt?: string;
	label?: string;
	heading?: string;
	subtitle?: string;
	description?: string;
}

interface ZoomParallaxProps {
	/** Array of images to be displayed in the parallax effect max 7 images */
	images: ParallaxImage[];
}

// Utility to get image luminance
const getImageLuminance = (src: string): Promise<number> => {
	return new Promise((resolve) => {
		const img = new Image();
		img.crossOrigin = 'Anonymous';
		img.src = src;
		img.onload = () => {
			const canvas = document.createElement('canvas');
			const ctx = canvas.getContext('2d');
			if (!ctx) return resolve(128);
			canvas.width = img.width;
			canvas.height = img.height;
			ctx.drawImage(img, 0, 0);
			const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
			const data = imageData.data;
			let r, g, b, avg;
			let colorSum = 0;
			for (let x = 0, len = data.length; x < len; x += 4) {
				r = data[x];
				g = data[x + 1];
				b = data[x + 2];
				avg = Math.floor((r + g + b) / 3);
				colorSum += avg;
			}
			const brightness = Math.floor(colorSum / (img.width * img.height));
			resolve(brightness);
		};
		img.onerror = () => resolve(128); // fallback to middle grey if error
	});
};

export function ZoomParallax({ images }: ZoomParallaxProps) {
	const container = useRef(null);
	const { scrollYProgress } = useScroll({
		target: container,
		offset: ['start start', 'end end'],
	});

	const [isFullscreen, setIsFullscreen] = useState(false);
	const [galleryIndex, setGalleryIndex] = useState(0);
	const [showHint, setShowHint] = useState(true);
	// Dynamic text background overlay opacity
	const [overlayOpacity, setOverlayOpacity] = useState(0.45);
	
	// Text color classes
	const textColorClass = 'text-[#E8D7B0] drop-shadow-xl [text-shadow:0_2px_20px_rgba(0,0,0,0.35)]';
	const textSubtitleClass = 'text-[#DCC08A] italic drop-shadow-xl [text-shadow:0_2px_20px_rgba(0,0,0,0.35)]';
	const textDescClass = 'text-[#E8D7B0]/80 drop-shadow-md font-light [text-shadow:0_2px_20px_rgba(0,0,0,0.35)]';
	const labelClass = 'text-[#CFAF74] drop-shadow-md font-bold tracking-[0.3em] uppercase [text-shadow:0_2px_20px_rgba(0,0,0,0.35)]';

	useMotionValueEvent(scrollYProgress, "change", (latest) => {
		// When the user scrolls past 0.85, the image is fully zoomed
		if (latest >= 0.85 && !isFullscreen) {
			setIsFullscreen(true);
		} else if (latest < 0.85 && isFullscreen) {
			setIsFullscreen(false);
			// Reset gallery if they scroll back up
			if (galleryIndex !== 0) setGalleryIndex(0);
		}
	});

	// Hint fade out logic
	useEffect(() => {
		if (isFullscreen && galleryIndex === 0) {
			const timer = setTimeout(() => {
				setShowHint(false);
			}, 3000);
			return () => clearTimeout(timer);
		} else if (!isFullscreen) {
			setShowHint(true);
		}
	}, [isFullscreen, galleryIndex]);

	// Update text color dynamically when gallery index changes
	useEffect(() => {
		let isMounted = true;
		const currentImage = images[galleryIndex];
		if (!currentImage) return;

		getImageLuminance(currentImage.src).then((luminance) => {
			if (!isMounted) return;
			// Bright image (> 140) -> slightly darken overlay behind text
			if (luminance > 140) {
				setOverlayOpacity(0.65);
			} else {
				// Dark image (< 140) -> reduce overlay intensity
				setOverlayOpacity(0.25);
			}
		});

		return () => { isMounted = false; };
	}, [galleryIndex, images]);

	const handleNext = () => {
		setGalleryIndex((prev) => (prev + 1) % images.length);
		setShowHint(false);
	};

	const handlePrev = () => {
		setGalleryIndex((prev) => (prev - 1 + images.length) % images.length);
		setShowHint(false);
	};

	// Touch handlers for mobile swipe
	const touchStartX = useRef<number | null>(null);
	const touchEndX = useRef<number | null>(null);

	const handleTouchStart = (e: React.TouchEvent) => {
		touchStartX.current = e.targetTouches[0].clientX;
	};

	const handleTouchMove = (e: React.TouchEvent) => {
		touchEndX.current = e.targetTouches[0].clientX;
	};

	const handleTouchEnd = () => {
		if (!touchStartX.current || !touchEndX.current) return;
		const distance = touchStartX.current - touchEndX.current;
		const isLeftSwipe = distance > 50;
		const isRightSwipe = distance < -50;
		
		if (isLeftSwipe) {
			handleNext();
		} else if (isRightSwipe) {
			handlePrev();
		}
		
		// Reset
		touchStartX.current = null;
		touchEndX.current = null;
	};

	const scale4 = useTransform(scrollYProgress, [0, 0.85, 1], [1, 4.02, 4.02]);
	const scale5 = useTransform(scrollYProgress, [0, 0.85, 1], [1, 5, 5]);
	const scale6 = useTransform(scrollYProgress, [0, 0.85, 1], [1, 6, 6]);
	const scale8 = useTransform(scrollYProgress, [0, 0.85, 1], [1, 8, 8]);
	const scale9 = useTransform(scrollYProgress, [0, 0.85, 1], [1, 9, 9]);

	// Text stays visible until the end of the scroll (1.0)
	const textOpacity = useTransform(scrollYProgress, [0.65, 0.85, 0.95, 1], [0, 1, 1, 1]);
	const textY = useTransform(scrollYProgress, [0.65, 0.85], [20, 0]);

	const scales = [scale4, scale5, scale6, scale5, scale6, scale8, scale9];

	return (
		<div ref={container} className="relative h-[350vh]">
			<div className="sticky top-0 h-screen overflow-hidden bg-black">
				
				{/* The Parallax Layers */}
				{images.map(({ src, alt }, index) => {
					const scale = scales[index % scales.length];

					return (
						<motion.div
							key={index}
							style={{ scale }}
							className={`absolute top-0 flex h-full w-full items-center justify-center ${index === 1 ? '[&>div]:!-top-[30vh] [&>div]:!left-[5vw] [&>div]:!h-[30vh] [&>div]:!w-[35vw]' : ''} ${index === 2 ? '[&>div]:!-top-[10vh] [&>div]:!-left-[25vw] [&>div]:!h-[45vh] [&>div]:!w-[20vw]' : ''} ${index === 3 ? '[&>div]:!left-[27.5vw] [&>div]:!h-[25vh] [&>div]:!w-[25vw]' : ''} ${index === 4 ? '[&>div]:!top-[27.5vh] [&>div]:!left-[5vw] [&>div]:!h-[25vh] [&>div]:!w-[20vw]' : ''} ${index === 5 ? '[&>div]:!top-[27.5vh] [&>div]:!-left-[22.5vw] [&>div]:!h-[25vh] [&>div]:!w-[30vw]' : ''} ${index === 6 ? '[&>div]:!top-[22.5vh] [&>div]:!left-[25vw] [&>div]:!h-[15vh] [&>div]:!w-[15vw]' : ''} `}
						>
							<div className="relative h-[25vh] w-[25vw] overflow-hidden bg-black [transform:translateZ(0)] will-change-transform">
								<img
									src={src || '/placeholder.svg'}
									alt={alt || `Parallax image ${index + 1}`}
									className="h-[102%] w-[102%] -ml-[1%] -mt-[1%] object-cover [backface-visibility:hidden] [transform:translateZ(0)]"
								/>
							</div>
						</motion.div>
					);
				})}

				{/* Gallery Image Overlay - Active only when index > 0 and isFullscreen */}
				<div className={`absolute inset-0 z-40 transition-opacity duration-500 pointer-events-none ${isFullscreen ? 'opacity-100' : 'opacity-0'}`}>
					<AnimatePresence initial={false}>
						{galleryIndex > 0 && (
							<motion.div
								key={galleryIndex}
								initial={{ opacity: 0, scale: 1.05 }}
								animate={{ opacity: 1, scale: 1 }}
								exit={{ opacity: 0, scale: 1.02 }}
								transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
								className="absolute inset-0"
							>
								<img 
									src={images[galleryIndex].src} 
									alt={images[galleryIndex].alt || 'Gallery Image'}
									className="w-full h-full object-cover"
								/>
							</motion.div>
						)}
					</AnimatePresence>
				</div>

				{/* Dynamic Luxury Description Overlay */}
				{images[galleryIndex] && (
					<motion.div
						style={{ opacity: textOpacity, y: textY }}
						className="absolute inset-0 z-50 flex flex-col justify-end pointer-events-none"
					>
						{/* Soft Gradient Overlay behind the text (left half) */}
						<div 
							className="absolute inset-0 bg-gradient-to-r from-black to-transparent w-full md:w-[70%] lg:w-[60%] pointer-events-none transition-opacity duration-1000" 
							style={{ opacity: overlayOpacity }}
						/>

						<div className="p-8 md:p-16 lg:p-24 relative z-10">
							<AnimatePresence mode="wait">
								<motion.div
									key={galleryIndex}
									initial={{ opacity: 0, y: 15 }}
									animate={{ opacity: 1, y: 0 }}
									exit={{ opacity: 0, y: -15 }}
									transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
									className="max-w-2xl"
								>
									{images[galleryIndex].label && (
										<span className={`text-[10px] md:text-xs mb-4 md:mb-6 block font-sans transition-colors duration-700 ${labelClass}`}>
											{images[galleryIndex].label}
										</span>
									)}
									{images[galleryIndex].heading && (
										<h3 className={`text-4xl md:text-6xl lg:text-7xl font-serif leading-[1.1] mb-4 md:mb-6 transition-colors duration-700 ${textColorClass}`}>
											{images[galleryIndex].heading}
											{images[galleryIndex].subtitle && (
												<>
													<br />
													<span className={`transition-colors duration-700 ${textSubtitleClass}`}>{images[galleryIndex].subtitle}</span>
												</>
											)}
										</h3>
									)}
									{images[galleryIndex].description && (
										<p className={`text-base md:text-xl font-sans leading-relaxed max-w-lg tracking-wide transition-colors duration-700 ${textDescClass}`}>
											{images[galleryIndex].description}
										</p>
									)}
								</motion.div>
							</AnimatePresence>
						</div>
					</motion.div>
				)}

				{/* Gallery Navigation Controls */}
				<div className={`absolute inset-0 z-[60] pointer-events-none transition-opacity duration-700 ${isFullscreen ? 'opacity-100' : 'opacity-0'}`}>
					
					{/* Desktop Arrows */}
					<div className="hidden md:flex absolute inset-y-0 left-8 right-8 items-center justify-between pointer-events-none">
						<button 
							onClick={handlePrev}
							className="pointer-events-auto w-14 h-14 rounded-full bg-black/20 backdrop-blur-md border border-white/10 flex items-center justify-center text-white hover:bg-white/20 hover:scale-105 transition-all duration-300 shadow-xl"
							aria-label="Previous image"
						>
							<ChevronLeft strokeWidth={1.5} className="w-6 h-6" />
						</button>
						<button 
							onClick={handleNext}
							className="pointer-events-auto w-14 h-14 rounded-full bg-black/20 backdrop-blur-md border border-white/10 flex items-center justify-center text-white hover:bg-white/20 hover:scale-105 transition-all duration-300 shadow-xl"
							aria-label="Next image"
						>
							<ChevronRight strokeWidth={1.5} className="w-6 h-6" />
						</button>
					</div>

					{/* Mobile Swipe Area */}
					<div 
						className="md:hidden absolute inset-0 pointer-events-auto touch-pan-y"
						onTouchStart={handleTouchStart}
						onTouchMove={handleTouchMove}
						onTouchEnd={handleTouchEnd}
					/>
					
					{/* Gallery Indicator */}
					<div className="absolute bottom-8 left-0 right-0 flex justify-center pointer-events-none">
						<div className="px-6 py-2 rounded-full bg-black/30 backdrop-blur-md border border-white/10 text-white font-sans text-xs tracking-widest flex items-center gap-3 shadow-xl">
							<span className="opacity-80">{(galleryIndex + 1).toString().padStart(2, '0')}</span>
							<span className="w-8 h-[1px] bg-white/40"></span>
							<span className="opacity-80">{images.length.toString().padStart(2, '0')}</span>
						</div>
					</div>

					{/* Discovery Hint */}
					<AnimatePresence>
						{showHint && isFullscreen && galleryIndex === 0 && (
							<motion.div 
								initial={{ opacity: 0, y: 10 }}
								animate={{ opacity: 1, y: 0 }}
								exit={{ opacity: 0, y: -10 }}
								transition={{ duration: 0.8, ease: "easeOut" }}
								className="absolute inset-0 flex items-center justify-center pointer-events-none"
							>
								<div className="px-6 py-3 rounded-full bg-black/40 backdrop-blur-xl border border-white/20 text-white font-sans text-sm tracking-wider flex items-center gap-4 shadow-2xl">
									<ChevronLeft className="w-4 h-4 opacity-70" />
									<span>Swipe To Explore</span>
									<ChevronRight className="w-4 h-4 opacity-70" />
								</div>
							</motion.div>
						)}
					</AnimatePresence>
				</div>
			</div>
		</div>
	);
}

