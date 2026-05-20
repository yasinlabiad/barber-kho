import { motion } from 'motion/react';
import { SERVICES, SALON_INFO } from '../constants';

export default function Booking() {
  return (
    <section id="booking" className="py-32 bg-luxury-black relative">
      <div className="max-w-4xl mx-auto px-6 md:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-luxury-charcoal p-8 md:p-16 border border-white/10"
        >
          <div className="text-center mb-12">
            <span className="text-luxury-gold uppercase tracking-[0.2em] text-xs font-medium block mb-4">Réservation</span>
            <h2 className="font-display text-4xl text-luxury-white mb-4">
              Prendre <span className="italic">Rendez-vous</span>
            </h2>
            <p className="text-luxury-white/50 text-sm font-light">
              Remplissez ce formulaire pour nous indiquer vos disponibilités, ou contactez-nous directement sur WhatsApp.
            </p>
          </div>

          <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="relative">
                <input 
                  type="text" 
                  id="name"
                  className="block w-full px-0 py-3 bg-transparent border-0 border-b border-white/20 text-luxury-white focus:ring-0 focus:border-luxury-gold transition-colors peer placeholder-transparent"
                  placeholder="Nom"
                />
                <label htmlFor="name" className="absolute left-0 -top-3.5 text-xs text-luxury-gold transition-all peer-placeholder-shown:text-sm peer-placeholder-shown:text-white/50 peer-placeholder-shown:top-3 peer-focus:-top-3.5 peer-focus:text-xs peer-focus:text-luxury-gold uppercase tracking-widest pointer-events-none">Nom complet</label>
              </div>

              <div className="relative">
                <input 
                  type="tel" 
                  id="phone"
                  className="block w-full px-0 py-3 bg-transparent border-0 border-b border-white/20 text-luxury-white focus:ring-0 focus:border-luxury-gold transition-colors peer placeholder-transparent"
                  placeholder="Téléphone"
                />
                <label htmlFor="phone" className="absolute left-0 -top-3.5 text-xs text-luxury-gold transition-all peer-placeholder-shown:text-sm peer-placeholder-shown:text-white/50 peer-placeholder-shown:top-3 peer-focus:-top-3.5 peer-focus:text-xs peer-focus:text-luxury-gold uppercase tracking-widest pointer-events-none">Téléphone</label>
              </div>
            </div>

            <div className="relative pt-2">
              <select 
                id="service"
                className="block w-full px-0 py-3 bg-transparent border-0 border-b border-white/20 text-luxury-white focus:ring-0 focus:border-luxury-gold transition-colors appearance-none"
                defaultValue=""
              >
                <option value="" disabled className="bg-luxury-charcoal text-white/50">Sélectionnez un service</option>
                {SERVICES.map(service => (
                  <option key={service.id} value={service.id} className="bg-luxury-charcoal">
                    {service.name} - {service.price}€
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-2">
              <div className="relative">
                <input 
                  type="date" 
                  id="date"
                  className="block w-full px-0 py-3 bg-transparent border-0 border-b border-white/20 text-luxury-white focus:ring-0 focus:border-luxury-gold transition-colors"
                />
                <label htmlFor="date" className="absolute left-0 -top-3.5 text-xs text-white/50 uppercase tracking-widest">Date</label>
              </div>

              <div className="relative">
                <input 
                  type="time" 
                  id="time"
                  className="block w-full px-0 py-3 bg-transparent border-0 border-b border-white/20 text-luxury-white focus:ring-0 focus:border-luxury-gold transition-colors"
                />
                <label htmlFor="time" className="absolute left-0 -top-3.5 text-xs text-white/50 uppercase tracking-widest">Heure</label>
              </div>
            </div>

            <div className="pt-8 flex flex-col sm:flex-row gap-6">
              <button 
                type="button"
                className="flex-1 bg-luxury-gold text-luxury-black py-4 uppercase tracking-widest text-xs font-semibold hover:bg-luxury-white transition-colors duration-300"
              >
                Confirmer la demande
              </button>
              
              <a 
                href={`https://wa.me/${SALON_INFO.phoneFormatted}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 border border-[#25D366] text-[#25D366] flex items-center justify-center gap-3 py-4 hover:bg-[#25D366] hover:text-black transition-colors duration-300 uppercase tracking-widest text-xs font-semibold"
              >
                <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className="css-i6dzq1"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>
                Réserver via WhatsApp
              </a>
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
