import { motion } from 'motion/react';
import { TESTIMONIALS } from '../constants';
import { Star } from 'lucide-react';

export default function Testimonials() {
  return (
    <section className="py-32 bg-luxury-charcoal relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-20">
          <span className="text-luxury-gold uppercase tracking-[0.2em] text-xs font-medium block mb-4">Avis Clients</span>
          <h2 className="font-display text-4xl md:text-5xl text-luxury-white leading-tight font-light">
            Ce Qu'Ils <span className="italic">Disent</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="bg-luxury-black p-10 border border-white/5 hover:border-luxury-gold/30 transition-colors duration-500 relative group"
            >
              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={14} className="fill-luxury-gold text-luxury-gold" />
                ))}
              </div>
              <p className="text-luxury-white/70 font-light italic mb-8 leading-relaxed">
                "{testimonial.text}"
              </p>
              <div className="flex items-center gap-4">
                <div className="w-10 h-[1px] bg-luxury-gold/50"></div>
                <span className="uppercase tracking-[0.1em] text-xs font-medium text-luxury-white">{testimonial.name}</span>
              </div>

              {/* Decorative corner */}
              <div className="absolute top-0 right-0 w-8 h-8 border-t border-r border-luxury-gold/0 group-hover:border-luxury-gold/50 transition-colors duration-500 m-4"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
