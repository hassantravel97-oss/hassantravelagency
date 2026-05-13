import { motion } from 'motion/react';
import { useForm } from 'react-hook-form';
import { Send, Upload, Phone, Mail, MapPin } from 'lucide-react';
import { useState } from 'react';

type FormData = {
  name: string;
  phone: string;
  email: string;
  country: string;
  service: string;
  message: string;
};

export default function LeadForm() {
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<FormData>();
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = async (data: FormData) => {
    // Simulated form submission
    console.log(data);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setSubmitted(true);
    reset();
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section id="contact" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Info Side */}
          <div className="flex flex-col justify-center">
            <motion.h2 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl lg:text-6xl mb-8"
            >
              Start Your <span className="text-gradient-gold">International Journey</span> Today
            </motion.h2>
            <p className="text-gray-400 text-lg mb-12 leading-relaxed">
              Don't leave your career to chance. Partner with experts who have a proven track record in European work permits and international placements.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 bg-brand-gold/10 rounded-full flex items-center justify-center text-brand-gold shrink-0">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="text-lg font-semibold mb-1">Call Shaibaaz Ahmed</h4>
                  <p className="text-gray-400">+91 98850 40701</p>
                </div>
              </div>
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 bg-brand-gold/10 rounded-full flex items-center justify-center text-brand-gold shrink-0">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="text-lg font-semibold mb-1">Email Inquiry</h4>
                  <p className="text-gray-400">hassantravel97@gmail.com</p>
                </div>
              </div>
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 bg-brand-gold/10 rounded-full flex items-center justify-center text-brand-gold shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="text-lg font-semibold mb-1">Head Office</h4>
                  <p className="text-gray-400">Attapur Pillar No 52, Mehdipatnam, Hyderabad</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form Side */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-gold p-8 md:p-12 rounded-[2rem] border-brand-gold/10"
          >
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                <div className="w-20 h-20 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center">
                  <Send size={40} />
                </div>
                <h3 className="text-2xl font-bold">Inquiry Received!</h3>
                <p className="text-gray-400">Our senior consultant will contact you within 24 business hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2">Full Name</label>
                    <input 
                      {...register("name", { required: "Name is required" })}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-gold/50 transition-colors"
                      placeholder="John Doe"
                    />
                    {errors.name && <span className="text-red-500 text-xs mt-1">{errors.name.message}</span>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2">WhatsApp Number</label>
                    <input 
                      {...register("phone", { required: "Phone is required" })}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-gold/50 transition-colors"
                      placeholder="+91 12345 67890"
                    />
                    {errors.phone && <span className="text-red-500 text-xs mt-1">{errors.phone.message}</span>}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2">Service Type</label>
                    <select 
                      {...register("service")}
                      className="w-full bg-brand-navy border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-gold/50 transition-colors appearance-none"
                    >
                      <option value="work">Work Visa</option>
                      <option value="tourist">Tourist Visa</option>
                      <option value="ticket">Air Ticketing</option>
                      <option value="consulting">Consultation</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2">Interested Country</label>
                    <input 
                      {...register("country")}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-gold/50 transition-colors"
                      placeholder="e.g. Romania"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">Upload Resume (Optional)</label>
                  <label className="w-full h-24 border-2 border-dashed border-white/10 rounded-xl flex flex-col items-center justify-center cursor-pointer hover:border-brand-gold/30 hover:bg-white/5 transition-all">
                    <Upload size={20} className="text-gray-500 mb-2" />
                    <span className="text-xs text-gray-500">PDF, DOCX up to 5MB</span>
                    <input type="file" className="hidden" />
                  </label>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">Message</label>
                  <textarea 
                    {...register("message")}
                    rows={4}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-gold/50 transition-colors"
                    placeholder="Tell us about your requirements..."
                  />
                </div>

                <button 
                  disabled={isSubmitting}
                  className="w-full btn-premium btn-gold flex items-center justify-center gap-2"
                >
                  {isSubmitting ? "Processing..." : (
                    <>
                      Submit Inquiry <Send size={18} />
                    </>
                  )}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
