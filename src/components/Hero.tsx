import { motion } from 'motion/react';
import { Search, Globe, Users, Trophy, Star } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative h-screen min-h-[800px] flex items-center justify-center overflow-hidden">
      {/* Background Video/Image Overlay */}
      <div className="absolute inset-0 z-0">
        <video 
          autoPlay 
          loop 
          muted 
          playsInline
          className="w-full h-full object-cover opacity-60"
          poster="https://images.unsplash.com/photo-1436491865332-7a61a109c0f3?auto=format&fit=crop&w=1920&q=80"
        >
          <source src="https://assets.mixkit.co/videos/preview/mixkit-clouds-seen-from-an-airplane-window-4422-large.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-brand-navy/90 via-brand-navy/60 to-brand-navy"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border-white/10 text-brand-gold-light text-sm font-medium mb-8">
            <Globe size={16} />
            <span>Over 10,000+ Visas Successfully Processed</span>
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl mb-6 leading-tight">
            Your Trusted Partner For <br />
            <span className="text-gradient-gold">International Visas</span>
          </h1>

          <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto mb-10 leading-relaxed">
            Leading experts in Europe Work Permits, Romania Projects, Slovakia Jobs, 
            Tourist Visas & Air Ticketing Solutions in Hyderabad.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="btn-premium btn-gold w-full sm:w-auto text-lg">
              Check Eligibility
            </button>
            <button className="btn-premium btn-outline-gold w-full sm:w-auto text-lg">
              Explore Vacancies
            </button>
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-24 border-t border-white/10 pt-10"
        >
          <div className="flex flex-col items-center">
            <span className="text-3xl font-display text-brand-gold font-bold">12+</span>
            <span className="text-gray-500 text-sm uppercase tracking-widest mt-2">Years Experience</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-3xl font-display text-brand-gold font-bold">98%</span>
            <span className="text-gray-500 text-sm uppercase tracking-widest mt-2">Visa Success rate</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-3xl font-display text-brand-gold font-bold">50+</span>
            <span className="text-gray-500 text-sm uppercase tracking-widest mt-2">Partner Countries</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-3xl font-display text-brand-gold font-bold">24/7</span>
            <span className="text-gray-500 text-sm uppercase tracking-widest mt-2">Expert Support</span>
          </div>
        </motion.div>
      </div>

      {/* Trust Badges */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 hidden md:flex items-center gap-12 opacity-40">
        <div className="flex items-center gap-2">
          <Trophy size={20} />
          <span className="text-xs font-bold uppercase tracking-widest">ISO Certified</span>
        </div>
        <div className="flex items-center gap-2">
          <Users size={20} />
          <span className="text-xs font-bold uppercase tracking-widest">Govt. Registered</span>
        </div>
        <div className="flex items-center gap-2">
          <Star size={20} className="fill-brand-gold text-brand-gold" />
          <span className="text-xs font-bold uppercase tracking-widest">Top Rated 4.9/5</span>
        </div>
      </div>
    </section>
  );
}
