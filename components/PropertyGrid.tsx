'use client';

import { motion } from 'framer-motion';
import SectionWrapper from '@/components/SectionWrapper';
import { revealFadeUp } from '@/lib/motion';

const PROPERTIES = [
  { id: 1, title: 'Casa del Acantilado', loc: 'Andalusia, Spain', price: '€8,900,000', img: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2070&auto=format&fit=crop' },
  { id: 2, title: 'Serenity Cove Villa', loc: 'Amalfi Coast, Italy', price: '€12,500,000', img: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?q=80&w=2074&auto=format&fit=crop' },
  { id: 3, title: 'The Brutalist Monolith', loc: 'Alentejo, Portugal', price: '€6,200,000', img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop' },
];

export default function PropertyGrid() {
  return (
    <div id="collection">
      <SectionWrapper theme="dark" withPadding={true}>
        {/* Header Block */}
        <div className="flex justify-between items-end mb-20 w-full select-none">
          <div>
            <span className="text-[10px] md:text-xs uppercase tracking-[0.25em] text-accent-beige font-semibold">
              The Collection
            </span>
            <h2 className="text-3xl md:text-4xl font-light tracking-tight text-white mt-4">
              Curated Residences
            </h2>
          </div>
          <button className="text-[10px] uppercase tracking-[0.2em] text-white/50 hover:text-white border-b border-white/20 pb-1 transition-all duration-500 ease-luxury font-medium">
            Browse All
          </button>
        </div>

        {/* Listings Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 w-full">
          {PROPERTIES.map((prop, idx) => (
            <motion.div 
              key={prop.id}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true, margin: '-50px' }}
              variants={revealFadeUp}
              custom={idx * 0.15}
              className="group cursor-pointer relative select-none"
            >
              {/* Aspect Ratio Box with zoom effect */}
              <div className="aspect-[4/5] w-full overflow-hidden relative bg-black/40 rounded-sm">
                <img 
                  src={prop.img} 
                  alt={prop.title} 
                  className="w-full h-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.07]"
                />
                {/* Visual shadow overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-85" />
                
                {/* Details inside card */}
                <div className="absolute bottom-6 left-6 right-6 flex flex-col justify-end">
                  <span className="text-xs text-accent-beige tracking-wider mb-1 font-mono">{prop.price}</span>
                  <h3 className="text-lg md:text-xl font-light tracking-wide text-white mb-1">
                    {prop.title}
                  </h3>
                  <p className="text-[9px] tracking-widest text-white/40 uppercase font-mono">{prop.loc}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </SectionWrapper>
    </div>
  );
}
