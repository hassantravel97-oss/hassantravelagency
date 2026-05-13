import { motion } from 'motion/react';
import { Menu, X, Phone, Globe } from 'lucide-react';
import { useState, useEffect } from 'react';
import { cn } from '../lib/utils';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Services', href: '#services' },
    { name: 'Jobs', href: '#jobs' },
    { name: 'Process', href: '#process' },
    { name: 'Destinations', href: '#destinations' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <>
      <header 
        className={cn(
          "fixed top-0 left-0 w-full z-50 transition-all duration-500 py-6",
          isScrolled ? "bg-brand-navy/80 backdrop-blur-xl border-b border-white/5 py-4" : "bg-transparent"
        )}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-2 group cursor-pointer">
            <div className="w-10 h-10 bg-brand-gold rounded-xl flex items-center justify-center text-brand-navy font-bold text-xl group-hover:rotate-12 transition-transform">
              H
            </div>
            <span className="text-2xl font-display font-bold tracking-tight">
              HASSAN <span className="text-brand-gold">TRAVEL</span>
            </span>
          </div>

          <nav className="hidden lg:flex items-center gap-10">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className="text-sm font-medium text-gray-300 hover:text-brand-gold transition-colors"
              >
                {link.name}
              </a>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-6">
            <a href="tel:+919885040701" className="flex items-center gap-2 text-sm font-semibold hover:text-brand-gold transition-colors">
              <Phone size={16} className="text-brand-gold" />
              +91 98850 40701
            </a>
            <button className="btn-premium btn-gold btn-sm py-2 px-6">
              Apply Now
            </button>
          </div>

          <button 
            className="lg:hidden text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <motion.div
        initial={false}
        animate={mobileMenuOpen ? { x: 0 } : { x: '100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className="fixed inset-0 z-40 bg-brand-navy lg:hidden pt-24 px-6"
      >
        <div className="flex flex-col gap-8 text-center">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              onClick={() => setMobileMenuOpen(false)}
              className="text-3xl font-display font-medium text-white p-4"
            >
              {link.name}
            </a>
          ))}
          <div className="h-px bg-white/10 my-4"></div>
          <button className="btn-premium btn-gold text-lg">
            Inquiry Now
          </button>
        </div>
      </motion.div>
    </>
  );
}
