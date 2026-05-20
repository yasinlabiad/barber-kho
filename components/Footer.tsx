import { SALON_INFO } from '../constants';
import { Instagram, Facebook, MapPin, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-luxury-black pt-20 pb-10 border-t border-white/10 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          
          <div className="lg:col-span-1">
            <span className="font-display text-3xl tracking-widest uppercase text-luxury-white block mb-6">
              {SALON_INFO.name}
            </span>
            <p className="text-luxury-white/50 text-sm font-light mb-6">
              Le rendez-vous incontournable pour l'élégance et le style au masculin. Une expérience premium et sur mesure.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="w-10 h-10 border border-white/20 flex items-center justify-center text-luxury-white hover:border-luxury-gold hover:text-luxury-gold transition-colors">
                <Instagram size={16} strokeWidth={1.5} />
              </a>
              <a href="#" className="w-10 h-10 border border-white/20 flex items-center justify-center text-luxury-white hover:border-luxury-gold hover:text-luxury-gold transition-colors">
                <Facebook size={16} strokeWidth={1.5} />
              </a>
            </div>
          </div>

          <div className="lg:col-span-1">
            <h4 className="text-sm uppercase tracking-widest text-luxury-gold mb-6 font-medium">Liens Rapides</h4>
            <ul className="space-y-4">
              <li><a href="#about" className="text-luxury-white/70 hover:text-luxury-gold transition-colors text-sm">À Propos</a></li>
              <li><a href="#services" className="text-luxury-white/70 hover:text-luxury-gold transition-colors text-sm">Services & Tarifs</a></li>
              <li><a href="#gallery" className="text-luxury-white/70 hover:text-luxury-gold transition-colors text-sm">Galerie</a></li>
              <li><a href="#booking" className="text-luxury-white/70 hover:text-luxury-gold transition-colors text-sm">Réservation</a></li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-sm uppercase tracking-widest text-luxury-gold mb-6 font-medium">Contact</h4>
            <div className="space-y-4">
              <div className="flex items-start gap-4 text-luxury-white/70">
                <MapPin size={18} className="mt-1 flex-shrink-0 text-luxury-gold" />
                <span className="text-sm leading-relaxed">{SALON_INFO.address}</span>
              </div>
              <div className="flex items-center gap-4 text-luxury-white/70">
                <Phone size={18} className="flex-shrink-0 text-luxury-gold" />
                <span className="text-sm">{SALON_INFO.phone}</span>
              </div>
            </div>
            
            <div className="mt-8">
              <h4 className="text-[10px] uppercase tracking-widest text-white/40 mb-3">S'inscrire à notre newsletter</h4>
              <form className="flex" onSubmit={(e) => e.preventDefault()}>
                <input 
                  type="email" 
                  placeholder="Votre adresse email" 
                  className="bg-transparent border-b border-white/20 text-white px-0 py-2 w-full focus:outline-none focus:border-luxury-gold text-sm placeholder-white/30"
                />
                <button type="submit" className="border-b border-white/20 text-luxury-gold uppercase text-[10px] tracking-widest px-4 hover:border-luxury-gold transition-colors">
                  OK
                </button>
              </form>
            </div>
          </div>

        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/40 text-xs tracking-wider">
            &copy; {new Date().getFullYear()} {SALON_INFO.name}. Tous droits réservés.
          </p>
          <div className="flex gap-6 text-white/40 text-xs tracking-wider">
            <a href="#" className="hover:text-white transition-colors">Mentions Légales</a>
            <a href="#" className="hover:text-white transition-colors">Politique de Confidentialité</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
