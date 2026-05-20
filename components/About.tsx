import { motion } from 'framer-motion';

export default function About() {
  return (
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
                    <div className="relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1 }}
              className="aspect-[3/4] overflow-hidden"
            >
              <img 
                src="https://images.unsplash.com/photo-1593702288056-b3eb259160d5?q=80&w=2940&auto=format&fit=crop" 
                alt="Barber precision cuts" 
                className="w-full h-full object-cover filter grayscale hover:grayscale-0 transition-all duration-700"
              />
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="absolute -bottom-8 -right-8 w-1/2 aspect-square p-4 bg-luxury-black border border-white/5"
            >
              <img 
                src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?q=80&w=2940&auto=format&fit=crop" 
                alt="Barber tools" 
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>

          <div>
            <span className="text-luxury-gold uppercase tracking-[0.2em] text-xs font-medium block mb-4">
              L'Artiste du Ciseau
            </span>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-luxury-white mb-8 leading-tight font-light">
              À Propos de <br />
              <span className="italic text-luxury-white/80">BARBER & KHO</span>
            </h2>
            
            <div className="space-y-6 text-luxury-white/60 font-light text-sm md:text-base leading-relaxed">
              <p>
                Niché au cœur de l'élégance, BARBER & KHO n'est pas un simple salon de coiffure, c'est un club exclusif dédié aux hommes modernes. Une atmosphère feutrée, inspirée des clubs de gentlemen parisiens les plus prestigieux.
              </p>
              <p>
                Notre philosophie repose sur la <strong>précision</strong> et l'<strong>élégance</strong>. Que ce soit pour un modern fade parfait, un entretien de barbe sur mesure ou de simples contours, chaque geste est maîtrisé.
              </p>
              <p>
                Venez pour une coupe, restez pour l'expérience grooming premium.
              </p>
            </div>

            <div className="mt-12 pt-12 border-t border-white/10 flex items-center justify-between">
              <div>
                <p className="text-luxury-gold font-display text-4xl mb-1 italic">Premium</p>
                <p className="uppercase tracking-[0.2em] text-[10px] text-white/50">Grooming</p>
              </div>
              <div className="w-[1px] h-12 bg-white/10"></div>
              <div>
                <p className="text-luxury-gold font-display text-4xl mb-1 italic">Précision</p>
                <p className="uppercase tracking-[0.2em] text-[10px] text-white/50">Expertise Barbe</p>
              </div>
            </div>
          </div>

        </div>
      </div>
      );
    }
