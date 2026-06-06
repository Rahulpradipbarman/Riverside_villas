'use client';


export default function Footer() {
  return (
    <footer className="relative bg-[#050505] pt-32 pb-12 px-8 md:px-16 border-t border-white/[0.04] z-20 select-none">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 max-w-[1400px] mx-auto mb-20">
        
        {/* Brand Block */}
        <div className="flex flex-col space-y-4">
          <span className="font-semibold tracking-[0.3em] text-lg uppercase text-white">VILLA NOIR</span>
          <p className="text-xs tracking-wide text-white/40 font-light max-w-xs leading-relaxed">
            Curated architectural structures designed to deliver custom, immersive living experiences.
          </p>
        </div>

        {/* Directory Links Grid Columns */}
        {['Collection', 'Firm', 'Inquiries'].map((section, idx) => (
          <div key={idx} className="flex flex-col space-y-4">
            <span className="text-[9px] md:text-[10px] tracking-[0.25em] text-accent-beige font-semibold uppercase">
              {section}
            </span>
            <ul className="space-y-2">
              {['Mediterranean', 'Americas', 'Design Process', 'Advisors', 'Press Room', 'Contact'].slice(idx * 2, idx * 2 + 3).map((link) => (
                <li key={link}>
                  <a 
                    href={`#${link.toLowerCase().replace(' ', '-')}`} 
                    className="text-xs text-white/40 hover:text-white transition-colors duration-500 ease-luxury"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Baseline legal links strip */}
      <div className="border-t border-white/[0.04] pt-12 flex flex-col sm:flex-row justify-between text-white/30 text-[9px] tracking-[0.2em] uppercase gap-4 sm:gap-0 max-w-[1400px] mx-auto font-mono">
        <span>© {new Date().getFullYear()} VILLA NOIR Properties. All rights reserved.</span>
        <div className="flex gap-8">
          <a href="#privacy" className="hover:text-white transition-colors duration-500 ease-luxury">Privacy Policy</a>
          <a href="#terms" className="hover:text-white transition-colors duration-500 ease-luxury">Terms of Use</a>
        </div>
      </div>
    </footer>
  );
}
