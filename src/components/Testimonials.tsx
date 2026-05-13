import { motion } from 'motion/react';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import { TESTIMONIALS } from '../constants';
import { useState } from 'react';

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((c) => (c + 1) % TESTIMONIALS.length);
  const prev = () => setCurrent((c) => (c - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);

  return (
    <section className="py-24 px-6 bg-brand-accent/20 relative overflow-hidden">
      {/* Decorative Blur */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-64 h-64 bg-brand-gold/10 rounded-full blur-[100px]"></div>
      
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center gap-16">
          <div className="w-full lg:w-1/3">
            <h2 className="text-4xl md:text-5xl mb-6 leading-tight">
              What Our <br />
              <span className="text-gradient-gold">Clients Say</span>
            </h2>
            <p className="text-gray-400 mb-10">
              Trusted by 5000+ candidates who successfully migrated and found their dream jobs abroad.
            </p>
            <div className="flex gap-4">
              <button 
                onClick={prev}
                className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-brand-gold hover:text-brand-navy transition-all"
              >
                <ChevronLeft size={24} />
              </button>
              <button 
                onClick={next}
                className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-brand-gold hover:text-brand-navy transition-all"
              >
                <ChevronRight size={24} />
              </button>
            </div>
          </div>

          <div className="w-full lg:w-2/3">
            <div className="relative">
              <motion.div
                key={current}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                className="glass-gold p-8 md:p-12 rounded-[2.5rem] relative"
              >
                <Quote className="absolute top-8 right-8 text-brand-gold/20 w-16 h-16" />
                <div className="flex items-center gap-1 mb-6">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={18} className={i < TESTIMONIALS[current].rating ? "fill-brand-gold text-brand-gold" : "text-gray-600"} />
                  ))}
                </div>
                <p className="text-xl md:text-2xl text-gray-200 italic mb-10 leading-relaxed">
                  "{TESTIMONIALS[current].content}"
                </p>
                <div className="flex items-center gap-4">
                  <img 
                    src={TESTIMONIALS[current].photo} 
                    alt={TESTIMONIALS[current].name} 
                    className="w-16 h-16 rounded-full object-cover border-2 border-brand-gold/30"
                  />
                  <div>
                    <h4 className="text-lg font-bold">{TESTIMONIALS[current].name}</h4>
                    <p className="text-brand-gold text-sm">{TESTIMONIALS[current].visaType}</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
