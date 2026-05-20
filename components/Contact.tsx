import { motion } from 'motion/react';
import { SALON_INFO, SCHEDULE } from '../constants';

export default function Contact() {
  return (
    <section id="contact" className="py-32 bg-luxury-black relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-luxury-gold uppercase tracking-[0.2em] text-xs font-medium block mb-4">Informations</span>
            <h2 className="font-display text-4xl md:text-5xl text-luxury-white mb-12 leading-tight">
              Nous <span className="italic">Trouver</span>
            </h2>

            <div className="space-y-10">
              <div>
                <p className="text-luxury-gold text-xs uppercase tracking-widest mb-3 font-medium">Adresse</p>
                <p className="text-luxury-white/70 font-light text-lg">{SALON_INFO.address}</p>
              </div>

              <div>
                <p className="text-luxury-gold text-xs uppercase tracking-widest mb-3 font-medium">Contact</p>
                <p className="text-luxury-white/70 font-light text-lg mb-1">{SALON_INFO.phone}</p>
                <p className="text-luxury-white/70 font-light text-lg">{SALON_INFO.email}</p>
              </div>

              <div>
                <p className="text-luxury-gold text-xs uppercase tracking-widest mb-4 font-medium">Horaires d'ouverture</p>
                <ul className="space-y-3">
                  {SCHEDULE.map(item => (
                    <li key={item.day} className="flex justify-between max-w-sm text-sm border-b border-white/5 pb-2">
                      <span className="text-luxury-white/70">{item.day}</span>
                      <span className={item.hours === 'Fermé' ? 'text-luxury-gold/50 italic' : 'text-luxury-white'}>
                        {item.hours}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-full h-[500px] border border-white/10 bg-luxury-charcoal filter grayscale hover:grayscale-0 transition-all duration-700 p-2"
          >
            <iframe 
              title="Salon Location"
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              loading="lazy" 
              allowFullScreen 
              referrerPolicy="no-referrer-when-downgrade"
              src={`https://maps.google.com/maps?q=${encodeURIComponent(SALON_INFO.mapQuery)}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
            ></iframe>
            {/* Note: In a real environment, replace QUICK_PLACEHOLDER with a real Google Maps Embed API key, or use an OpenStreetMap iframe map to avoid needing a key immediately.
                Actually we should use normal open maps embed if no key.
            */}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
