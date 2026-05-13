import { motion } from 'motion/react';
import { Globe, CheckCircle, FileText, Sparkles } from 'lucide-react';

const steps = [
  {
    title: 'Free Consultation',
    description: 'Expert profiling and eligibility check for your desired destination.',
    icon: Globe
  },
  {
    title: 'Document Verification',
    description: 'Rigorous auditing of your educational and professional credentials.',
    icon: CheckCircle
  },
  {
    title: 'Job/Visa Filing',
    description: 'Direct submission to European employers or Embassy portals.',
    icon: FileText
  },
  {
    title: 'Visa Approval',
    description: 'Handling security calls and interview preparation for high success.',
    icon: Sparkles
  }
];

export default function WorkProcess() {
  return (
    <section id="process" className="py-24 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl mb-4">
            How It <span className="text-gradient-gold">Works</span>
          </h2>
          <p className="text-gray-400">Our streamlined 4-step process ensures transparency and speed.</p>
        </div>

        <div className="relative">
          {/* Connector Line */}
          <div className="hidden lg:block absolute top-[60px] left-[10%] right-[10%] h-px bg-gradient-to-r from-transparent via-brand-gold/30 to-transparent"></div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                className="relative flex flex-col items-center text-center group"
              >
                <div className="w-24 h-24 bg-brand-navy border border-brand-gold/20 rounded-[2rem] flex items-center justify-center mb-8 relative z-10 group-hover:bg-brand-gold group-hover:text-brand-navy transition-all duration-500 group-hover:-translate-y-2">
                  <step.icon size={40} />
                  <div className="absolute -bottom-3 -right-3 w-10 h-10 bg-brand-accent rounded-full border border-brand-gold/20 flex items-center justify-center text-sm font-bold text-brand-gold">
                    0{index + 1}
                  </div>
                </div>
                <h4 className="text-xl font-bold mb-4">{step.title}</h4>
                <p className="text-gray-400 text-sm leading-relaxed px-4">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
