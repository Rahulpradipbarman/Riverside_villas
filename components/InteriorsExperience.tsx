import React from 'react';
import { ZoomParallax, ParallaxImage } from '@/components/ui/zoom-parallax';

const images: ParallaxImage[] = [
  {
    src: '/images/interiors/oceanfront.png',
    alt: 'Oceanfront Interior',
    label: 'OCEANFRONT COLLECTION',
    heading: 'Where The Horizon',
    subtitle: 'Becomes Home.',
    description: 'Panoramic interiors designed to dissolve the boundary between architecture and the sea.'
  },
  {
    src: '/images/interiors/mountain.png',
    alt: 'Mountain Retreat Interior',
    label: 'MOUNTAIN RETREAT',
    heading: 'Elevation and',
    subtitle: 'Tranquility.',
    description: 'Immersive high-altitude living spaces crafted from natural stone and premium timber.'
  },
  {
    src: '/images/interiors/forest.png',
    alt: 'Forest Interior',
    label: 'FOREST SANCTUARY',
    heading: 'Embraced by',
    subtitle: 'Nature.',
    description: 'Minimalist Scandinavian design principles meeting the raw beauty of ancient woodlands.'
  },
  {
    src: '/images/interiors/snow.png',
    alt: 'Snow Chalet Interior',
    label: 'ALPINE CHALET',
    heading: 'Warmth Amidst',
    subtitle: 'The Frost.',
    description: 'Luxurious winter escapes featuring modern hearths and panoramic snowscapes.'
  },
  {
    src: '/images/interiors/desert.png',
    alt: 'Desert Luxury Villa Interior',
    label: 'DESERT OASIS',
    heading: 'Minimalism in',
    subtitle: 'The Dunes.',
    description: 'Earthy tones and sleek architecture harmonizing with the vast, sun-drenched landscape.'
  },
  {
    src: '/images/interiors/lakeside.png',
    alt: 'Lakeside Residence Interior',
    label: 'LAKESIDE HAVEN',
    heading: 'Reflections of',
    subtitle: 'Serenity.',
    description: 'Glass pavilions offering uninterrupted morning light and tranquil water views.'
  },
  {
    src: '/images/interiors/mediterranean.png',
    alt: 'Mediterranean Coastal Interior',
    label: 'MEDITERRANEAN VILLA',
    heading: 'Sun-Drenched',
    subtitle: 'Elegance.',
    description: 'White stone textures and open horizons inspired by the finest coastal resorts.'
  }
];

export default function InteriorsExperience() {
  return (
    <section className="relative w-full bg-black text-white py-24 md:py-40">
      {/* Intro Text for the section */}
      <div className="container mx-auto px-6 lg:px-12 mb-20 md:mb-32">
        <div className="max-w-4xl mx-auto text-center flex flex-col items-center">
          <span className="text-xs md:text-sm tracking-[0.3em] uppercase text-[#E5D3B3] mb-8 font-sans">
            INTERIORS EXPERIENCE
          </span>
          <h2 className="text-5xl md:text-7xl font-serif mb-6 leading-tight">
            Designed for Living.<br />
            <span className="italic text-white/80">Crafted for Emotion.</span>
          </h2>
          <p className="text-lg md:text-xl text-white/60 font-sans max-w-2xl leading-relaxed mt-6">
            A collection of extraordinary interior spaces where architecture, nature, and luxury become one.
          </p>
        </div>
      </div>

      {/* The Parallax Zoom Component */}
      <ZoomParallax images={images} />
    </section>
  );
}
