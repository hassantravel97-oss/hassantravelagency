import { Globe, Phone, Mail, MapPin, Instagram, Facebook, Twitter, Linkedin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="pt-24 pb-12 px-6 border-t border-white/5 bg-brand-navy">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-brand-gold rounded-xl flex items-center justify-center text-brand-navy font-bold text-xl">
                H
              </div>
              <span className="text-2xl font-display font-bold tracking-tight">
                HASSAN <span className="text-brand-gold">TRAVEL</span>
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-8">
              Hassan Travel Agency is a premium international visa consultancy and overseas recruitment firm specializing in European work permits and travel solutions. Managed by Shaibaaz Ahmed.
            </p>
            <div className="flex gap-4">
              {[Instagram, Facebook, Twitter, Linkedin].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-brand-gold hover:text-brand-navy transition-all">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-8">Quick Links</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              {['About Us', 'Latest Jobs', 'Europe Work Visa', 'Tourist Visas', 'Air Ticketing'].map(link => (
                <li key={link}>
                  <a href="#" className="hover:text-brand-gold transition-colors">{link}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-lg font-bold mb-8">Support</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              {['FAQs', 'Process Timeline', 'Document Check', 'Visa Success', 'Privacy Policy'].map(link => (
                <li key={link}>
                  <a href="#" className="hover:text-brand-gold transition-colors">{link}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-bold mb-8">Get In Touch</h4>
            <div className="space-y-6 text-sm text-gray-400">
              <div className="flex items-start gap-4">
                <MapPin className="text-brand-gold shrink-0" size={20} />
                <span>Attapur Pillar No 52, Mehdipatnam, Hyderabad</span>
              </div>
              <div className="flex items-center gap-4">
                <Phone className="text-brand-gold shrink-0" size={20} />
                <span>+91 98850 40701 - Shaibaaz Ahmed</span>
              </div>
              <div className="flex items-center gap-4">
                <Mail className="text-brand-gold shrink-0" size={20} />
                <span>hassantravel97@gmail.com</span>
              </div>
            </div>
          </div>
        </div>

        {/* Map Placeholder */}
        <div className="w-full h-48 rounded-[2rem] overflow-hidden grayscale opacity-50 mb-12 border border-white/5">
           <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d121812.31174987!2d78.3687!3d17.4334!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb99daeaecd321%3A0xea8e7e163359d9!2sHyderabad%2C%20Telangana!5e0!3m2!1sen!2sin!4v1625562000000!5m2!1sen!2sin" 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen 
            loading="lazy" 
          />
        </div>

        <div className="pt-12 border-t border-white/5 text-center text-xs text-gray-500">
          <p>© {new Date().getFullYear()} Hassan Travel Agency. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
