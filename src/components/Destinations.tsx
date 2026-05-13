import { motion } from 'motion/react';
import { ExternalLink } from 'lucide-react';
import { COUNTRIES } from '../constants';

export default function Destinations() {
  return (
    <section id="destinations" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl mb-4">
            Popular <span className="text-gradient-gold">Destinations</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            We specialize in providing high-end visa services to the world's most sought-after work and travel destinations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {COUNTRIES.map((country, index) => (
            <motion.div
              key={country.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative h-[450px] rounded-[2rem] overflow-hidden cursor-pointer"
            >
              <img 
                src={country.image} 
                alt={country.name} 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-navy via-brand-navy/20 to-transparent"></div>
              
              <div className="absolute bottom-0 left-0 w-full p-8">
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-3xl">{country.flag}</span>
                  <h3 className="text-3xl font-bold">{country.name}</h3>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-6 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
                  <div className="glass p-3 rounded-xl border-white/10">
                    <p className="text-[10px] text-gray-400 uppercase tracking-widest mb-1">Avg. Salary</p>
                    <p className="text-sm font-semibold">{country.avgSalary}</p>
                  </div>
                  <div className="glass p-3 rounded-xl border-white/10">
                    <p className="text-[10px] text-gray-400 uppercase tracking-widest mb-1">Processing</p>
                    <p className="text-sm font-semibold">{country.processingTime}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2 flex-wrap mb-6">
                  {country.visaTypes.map(type => (
                    <span key={type} className="text-xs bg-brand-gold/20 text-brand-gold-light px-3 py-1 rounded-full border border-brand-gold/30">
                      {type}
                    </span>
                  ))}
                </div>

                <button className="flex items-center gap-2 text-brand-gold font-bold hover:gap-3 transition-all duration-300">
                  Explore Now <ExternalLink size={16} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
