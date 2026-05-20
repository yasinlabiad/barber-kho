import { motion } from 'motion/react';
import { SERVICES } from '../constants';

export default function Services() {
  return (
    <section id="services" className="py-32 bg-luxury-charcoal relative">
      <div className="absolute inset-0 opacity-5 pointer-events-none" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'1\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")' }}></div>
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center mb-20">
          <span className="text-luxury-gold uppercase tracking-[0.2em] text-xs font-medium block mb-4">Notre Expertise</span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-luxury-white leading-tight font-light">
            La Carte des <span className="italic">Soins</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
          {SERVICES.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group border-b border-white/10 pb-6 hover:border-luxury-gold/50 transition-colors duration-300 relative"
            >
              <div className="flex justify-between items-end mb-2">
                <h3 className="text-lg md:text-xl font-medium tracking-wide text-luxury-white group-hover:text-luxury-gold transition-colors duration-300">
                  {service.name}
                </h3>
                <div className="flex items-center gap-4">
                  <div className="w-12 border-b border-white/20 mb-2 group-hover:border-luxury-gold/50 transition-colors hidden sm:block"></div>
                  <span className="font-display text-2xl text-luxury-white">{service.price}€</span>
                </div>
              </div>
              <div className="flex justify-between items-center text-sm">
                <p className="text-luxury-white/50 font-light">{service.description}</p>
                <span className="text-luxury-gold text-xs tracking-widest uppercase opacity-70">{service.duration}</span>
              </div>
              
              {/* Hover highlight effect */}
              <div className="absolute -inset-x-4 -inset-y-4 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10 rounded-lg pointer-events-none"></div>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 text-center">
          <a 
            href="#booking"
            className="inline-block px-10 py-4 bg-transparent border border-luxury-gold text-luxury-gold uppercase tracking-widest text-xs font-semibold hover:bg-luxury-gold hover:text-luxury-black transition-colors duration-300"
          >
            Réserver maintenant
          </a>
        </div>
      </div>
    </section>
  );
}
