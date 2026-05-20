import { motion } from 'motion/react';
import { useState, useRef, useEffect } from 'react';

export default function BeforeAfter() {
  const [sliderPosition, setSliderPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const percent = (x / rect.width) * 100;
    setSliderPosition(percent);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging) handleMove(e.clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (isDragging) handleMove(e.touches[0].clientX);
  };

  return (
    <section className="py-32 bg-luxury-black relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <span className="text-luxury-gold uppercase tracking-[0.2em] text-xs font-medium block mb-4">Transformation</span>
          <h2 className="font-display text-4xl md:text-5xl text-luxury-white leading-tight font-light">
            L'Excellence en <span className="italic">Image</span>
          </h2>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="relative w-full aspect-[4/3] md:aspect-[16/9] cursor-ew-resize select-none overflow-hidden border border-white/10 group"
          ref={containerRef}
          onMouseDown={(e) => {
            setIsDragging(true);
            handleMove(e.clientX);
          }}
          onMouseUp={() => setIsDragging(false)}
          onMouseLeave={() => setIsDragging(false)}
          onMouseMove={handleMouseMove}
          onTouchStart={(e) => {
            setIsDragging(true);
            handleMove(e.touches[0].clientX);
          }}
          onTouchEnd={() => setIsDragging(false)}
          onTouchMove={handleTouchMove}
        >
          {/* After image (Background) */}
          <div 
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1599351431202-1e0f0137899a?q=80&w=2944&auto=format&fit=crop")' }}
          >
            <div className="absolute inset-0 bg-black/20"></div>
          </div>
          <div className="absolute top-6 right-6 px-4 py-1 bg-luxury-black/60 backdrop-blur border border-white/10 text-white text-[10px] tracking-widest uppercase">
            Après
          </div>

          {/* Before image (Foreground, clipped) */}
          <div 
            className="absolute top-0 left-0 bottom-0 bg-cover bg-center"
            style={{ 
              backgroundImage: 'url("https://images.unsplash.com/photo-1517832606299-7ae9b620a186?q=80&w=2800&auto=format&fit=crop")',
              width: `${sliderPosition}%` 
            }}
          >
            <div className="absolute inset-0 bg-black/40"></div>
            <div className="absolute top-6 left-6 px-4 py-1 bg-luxury-black/60 backdrop-blur border border-white/10 text-white text-[10px] tracking-widest uppercase whitespace-nowrap">
              Avant
            </div>
          </div>

          {/* Slider handler */}
          <div 
            className="absolute top-0 bottom-0 w-1 bg-luxury-gold shadow-[0_0_15px_rgba(198,167,105,0.5)] transform -translate-x-1/2"
            style={{ left: `${sliderPosition}%` }}
          >
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-8 h-8 md:w-12 md:h-12 bg-luxury-gold rounded-full flex justify-center items-center shadow-lg group-hover:scale-110 transition-transform">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#0B0B0B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M15 18l6-6-6-6" />
                <path d="M9 18l-6-6 6-6" />
              </svg>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
