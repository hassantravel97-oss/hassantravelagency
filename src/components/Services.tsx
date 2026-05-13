import { motion } from 'motion/react';
import * as Icons from 'lucide-react';
import { Service } from '../types';
import { SERVICES } from '../constants';

const ServiceIcon = ({ name, className }: { name: string, className?: string }) => {
  const LucideIcon = (Icons as any)[name];
  return LucideIcon ? <LucideIcon className={className} /> : null;
};

export default function Services() {
  return (
    <section id="services" className="py-24 px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl mb-4"
          >
            Our <span className="text-gradient-gold">Premium Services</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-gray-400 max-w-2xl mx-auto"
          >
            We offer end-to-end solutions for your international career and travel aspirations.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="glass p-8 rounded-2xl group border-white/5 hover:border-brand-gold/50 transition-all duration-500"
            >
              <div className="w-14 h-14 bg-brand-gold/10 rounded-xl flex items-center justify-center mb-6 text-brand-gold group-hover:bg-brand-gold group-hover:text-brand-navy transition-all duration-300">
                <ServiceIcon name={service.icon} />
              </div>
              <h3 className="text-xl mb-3">{service.title}</h3>
              <p className="text-gray-400 text-sm mb-6 leading-relaxed">
                {service.description}
              </p>
              <div className="flex items-center justify-between">
                <button className="text-brand-gold text-sm font-semibold hover:underline decoration-2 underline-offset-4">
                  Apply Now
                </button>
                <div className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center group-hover:border-brand-gold/50">
                  <Icons.ArrowUpRight size={16} className="text-gray-400 group-hover:text-brand-gold transition-colors" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
