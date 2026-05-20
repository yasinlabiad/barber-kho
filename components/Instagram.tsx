import { motion } from 'motion/react';
import { SALON_INFO } from '../constants';
import { Instagram as InstagramIcon } from 'lucide-react';

export default function Instagram() {
  const posts = [
    "https://images.unsplash.com/photo-1621605815971-fbc98d665033?q=80&w=2940&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1593702288056-b3eb259160d5?q=80&w=2940&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1541963463532-d68292c34b19?q=80&w=2500&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1493256338651-d82f7acb2b38?q=80&w=2940&auto=format&fit=crop",
  ];

  return (
    <section className="py-24 bg-luxury-charcoal relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 md:px-12 text-center mb-12">
        <a 
          href={`https://instagram.com/${SALON_INFO.instagram.replace('@', '')}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex flex-col items-center group"
        >
          <InstagramIcon size={32} className="text-luxury-gold mb-6 group-hover:scale-110 transition-transform duration-300" strokeWidth={1} />
          <h2 className="font-display text-3xl md:text-4xl text-luxury-white mb-2">
            Rejoignez le <span className="italic">Club</span>
          </h2>
          <p className="text-luxury-gold uppercase tracking-widest text-xs">{SALON_INFO.instagram}</p>
        </a>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-1 md:gap-2 px-1 md:px-2">
        {posts.map((src, index) => (
          <motion.a
            key={index}
            href={`https://instagram.com/${SALON_INFO.instagram.replace('@', '')}`}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="relative aspect-square overflow-hidden group block"
          >
            <img 
              src={src} 
              alt="Instagram post" 
              className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 transition-all duration-700 pointer-events-none"
            />
            <div className="absolute inset-0 bg-luxury-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
              <InstagramIcon size={24} className="text-luxury-white" />
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  );
}
