import { motion } from 'motion/react';
import { MapPin, Wallet, Calendar, CheckCircle2, Flame } from 'lucide-react';
import { JOBS } from '../constants';

export default function JobVacancies() {
  return (
    <section id="jobs" className="py-24 px-6 bg-brand-accent/30">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-5xl mb-4">
              Latest <span className="text-gradient-gold">Job Openings</span>
            </h2>
            <p className="text-gray-400">
              Explore verified job vacancies across Europe with full transparency and support.
            </p>
          </div>
          <button className="btn-premium btn-outline-gold whitespace-nowrap">
            View All Vacancies
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {JOBS.map((job, index) => (
            <motion.div
              key={job.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass rounded-3xl overflow-hidden group hover:shadow-[0_20px_50px_rgba(0,0,0,0.5)] transition-all duration-500"
            >
              <div className="bg-gradient-to-r from-brand-gold/20 to-transparent p-6 pb-0">
                {job.urgent && (
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-500/20 text-red-500 text-xs font-bold uppercase tracking-wider mb-4 animate-pulse">
                    <Flame size={12} />
                    Urgent Hiring
                  </div>
                )}
                <h3 className="text-2xl mb-2 group-hover:text-brand-gold transition-colors">{job.title}</h3>
                <div className="flex items-center gap-2 text-gray-400 text-sm mb-6">
                  <MapPin size={14} className="text-brand-gold" />
                  {job.country}
                </div>
              </div>

              <div className="p-6 space-y-4">
                <div className="flex justify-between items-center py-3 border-b border-white/5">
                  <div className="flex items-center gap-2 text-gray-400 text-sm">
                    <Wallet size={16} /> Salary
                  </div>
                  <span className="font-semibold text-brand-gold">{job.salary}</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-white/5">
                  <div className="flex items-center gap-2 text-gray-400 text-sm">
                    <Calendar size={16} /> Processing
                  </div>
                  <span>{job.processingTime}</span>
                </div>

                <div className="py-2">
                  <p className="text-xs uppercase text-gray-500 font-bold mb-3 tracking-widest">Benefits</p>
                  <div className="flex flex-wrap gap-2">
                    {job.benefits.map((benefit, i) => (
                      <span key={i} className="text-xs bg-white/5 px-3 py-1 rounded-full text-gray-300 flex items-center gap-1">
                        <CheckCircle2 size={10} className="text-brand-gold" />
                        {benefit}
                      </span>
                    ))}
                  </div>
                </div>

                <button className="w-full btn-premium btn-gold mt-4">
                  Apply Now
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
