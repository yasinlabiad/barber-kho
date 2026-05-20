import { motion } from 'motion/react';

export default function Hero() {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-luxury-black">
      {/* Background Image with Dark Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ 
          backgroundImage: 'url("https://images.unsplash.com/photo-1621605815971-fbc98d665033?q=80&w=2940&auto=format&fit=crop")',
        }}
      >
        <div className="absolute inset-0 bg-luxury-black/70 mix-blend-multiply"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-transparent to-luxury-black/50"></div>
      </div>

      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto mt-20">
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="uppercase tracking-[0.2em] text-luxury-gold text-xs md:text-sm mb-6 font-medium"
        >
          Une Expérience Barber Premium
        </motion.p>
        
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="font-display text-6xl md:text-8xl lg:text-9xl text-luxury-white mb-6 leading-[0.9] font-light"
        >
          Le Style <br />
          <span className="italic text-luxury-white/90">Commence</span> Ici
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-luxury-white/60 max-w-lg mx-auto text-sm md:text-base mb-12 font-light"
        >
          Bienvenue dans l'univers exclusif des hommes modernes. Précision, élégance et savoir-faire traditionnel se rencontrent.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6"
        >
          <a 
            href="#booking"
            className="px-8 py-4 bg-luxury-gold text-luxury-black uppercase tracking-widest text-xs font-semibold hover:bg-luxury-white transition-colors duration-300 w-full sm:w-auto text-center"
          >
            Prendre Rendez-vous
          </a>
          <a 
            href="#services"
            className="px-8 py-4 border border-luxury-gold/50 text-luxury-white uppercase tracking-widest text-xs font-medium hover:border-luxury-gold transition-colors duration-300 w-full sm:w-auto text-center"
          >
            Découvrir Nos Services
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-[0.3em] text-luxury-white/50">Découvrir</span>
        <div className="w-[1px] h-12 bg-white/20 relative overflow-hidden">
          <motion.div 
            animate={{ y: [0, 48, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
            className="w-full h-1/2 bg-luxury-gold absolute top-0"
          />
        </div>
      </motion.div>
    </section>
  );
}
