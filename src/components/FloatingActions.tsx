import { motion } from 'motion/react';
import { Phone, MessageSquare, ChevronUp } from 'lucide-react';
import { useState, useEffect } from 'react';
import { cn } from '../lib/utils';

export default function FloatingActions() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="fixed bottom-6 right-6 flex flex-col gap-4 z-50">
      {showScrollTop && (
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          onClick={scrollToTop}
          className="p-3 bg-brand-accent/80 backdrop-blur-md border border-white/10 rounded-full text-white hover:bg-brand-gold hover:text-brand-navy transition-all duration-300 shadow-lg"
          aria-label="Scroll to top"
        >
          <ChevronUp size={24} />
        </motion.button>
      )}

      <motion.a
        href="https://wa.me/919885040701" // Updated number
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="p-4 bg-[#25D366] rounded-full text-white shadow-xl hover:shadow-[#25D366]/40 transition-all duration-300"
        aria-label="Chat on WhatsApp"
      >
        <MessageSquare size={28} fill="white" />
      </motion.a>

      <motion.a
        href="tel:+919885040701" // Updated number
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="p-4 bg-brand-gold rounded-full text-brand-navy shadow-xl hover:shadow-brand-gold/40 transition-all duration-300"
        aria-label="Call Now"
      >
        <Phone size={28} />
      </motion.a>
    </div>
  );
}
