'use client';

import { useScroll, useTransform, motion } from 'framer-motion';
import { useRef } from 'react';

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

export function ZoomParallax({ images }: ZoomParallaxProps) {
	const container = useRef(null);
	const { scrollYProgress } = useScroll({
		target: container,
		offset: ['start start', 'end end'],
	});

	const scale4 = useTransform(scrollYProgress, [0, 0.85, 1], [1, 4.02, 4.02]);
	const scale5 = useTransform(scrollYProgress, [0, 0.85, 1], [1, 5, 5]);
	const scale6 = useTransform(scrollYProgress, [0, 0.85, 1], [1, 6, 6]);
	const scale8 = useTransform(scrollYProgress, [0, 0.85, 1], [1, 8, 8]);
	const scale9 = useTransform(scrollYProgress, [0, 0.85, 1], [1, 9, 9]);

	const textOpacity = useTransform(scrollYProgress, [0.65, 0.85, 0.95, 1], [0, 1, 1, 0]);
	const textY = useTransform(scrollYProgress, [0.65, 0.85], [20, 0]);

	const scales = [scale4, scale5, scale6, scale5, scale6, scale8, scale9];

	return (
		<div ref={container} className="relative h-[350vh]">
			<div className="sticky top-0 h-screen overflow-hidden bg-black">
				{images.map(({ src, alt, label, heading, subtitle, description }, index) => {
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

				{/* Luxury Description Overlay for the main central image */}
				{images[0] && (
					<motion.div
						style={{ opacity: textOpacity, y: textY }}
						className="absolute inset-0 z-50 flex flex-col justify-end p-8 md:p-16 lg:p-24 pointer-events-none"
					>
						<div className="max-w-2xl">
							{images[0].label && (
								<span className="text-[10px] md:text-xs tracking-[0.3em] uppercase text-[#E5D3B3] mb-4 md:mb-6 block font-sans drop-shadow-md">
									{images[0].label}
								</span>
							)}
							{images[0].heading && (
								<h3 className="text-4xl md:text-6xl lg:text-7xl font-serif text-white leading-[1.1] mb-4 md:mb-6 drop-shadow-xl">
									{images[0].heading}
									{images[0].subtitle && (
										<>
											<br />
											<span className="italic text-white/90">{images[0].subtitle}</span>
										</>
									)}
								</h3>
							)}
							{images[0].description && (
								<p className="text-base md:text-xl text-white/80 font-sans leading-relaxed drop-shadow-md max-w-lg font-light tracking-wide">
									{images[0].description}
								</p>
							)}
						</div>
					</motion.div>
				)}
			</div>
		</div>
	);
}
