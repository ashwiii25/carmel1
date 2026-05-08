import { motion } from 'motion/react';
import { Phone, Ambulance, ShieldAlert } from 'lucide-react';

export default function Emergency() {
  return (
    <section className="py-24 lg:py-32 relative bg-transparent">
      {/* Dynamic Background Elements */}
      <div className="absolute inset-0 bg-red-900/10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <div className="text-left">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="inline-flex items-center justify-center w-16 h-16 rounded-[1.5rem] bg-white text-[#991b1b] mb-10 shadow-2xl"
            >
              <ShieldAlert className="w-8 h-8 stroke-[1.5]" />
            </motion.div>
            
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl lg:text-[4.5rem] font-display font-black text-white leading-[1.1] mb-8 text-left"
            >
              Priority Care,<br className="hidden sm:block" />Every Second.
            </motion.h2>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-lg sm:text-xl text-red-100/90 mb-10 max-w-lg font-light leading-relaxed lg:mx-0 text-left"
            >
              Fully equipped to handle critical life-saving interventions round the clock. Immediate response, advanced trauma care, and dedicated cardiac support.
            </motion.p>
          </div>

          <div className="flex flex-col sm:flex-row gap-6 lg:justify-end">
            <motion.a
              href="tel:04842624444"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="group bg-white/10 backdrop-blur-md border border-white/20 p-8 sm:p-10 rounded-[2.5rem] hover:bg-white/20 transition-all flex-1 md:flex-none relative overflow-hidden shadow-2xl"
            >
              <div className="relative z-10 flex flex-col items-start text-white">
                <Phone className="w-8 h-8 mb-6 stroke-[1.5] group-hover:scale-110 transition-transform duration-300" />
                <p className="text-[0.65rem] font-bold uppercase tracking-[0.2em] mb-3 opacity-90">Emergency Hotline</p>
                <p className="text-3xl sm:text-4xl font-display font-bold tracking-tight">0484 262 4444</p>
              </div>
            </motion.a>

            <motion.a
              href="tel:04842624445"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="group bg-white p-8 sm:p-10 rounded-[2.5rem] shadow-2xl hover:shadow-[0_20px_60px_rgba(0,0,0,0.3)] hover:-translate-y-2 transition-all duration-500 flex-1 md:flex-none relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-red-50 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out rounded-[2.5rem]" />
              <div className="relative z-10 flex flex-col items-start text-[#991b1b]">
                <Ambulance className="w-8 h-8 mb-6 stroke-[1.5] group-hover:scale-110 transition-transform duration-300" />
                <p className="text-[0.65rem] font-bold uppercase tracking-[0.2em] mb-3 text-slate-500">Ambulance Service</p>
                <p className="text-3xl sm:text-4xl font-display font-bold text-slate-900 tracking-tight group-hover:text-[#991b1b] transition-colors">Call Now</p>
              </div>
            </motion.a>
          </div>
        </div>
      </div>
    </section>
  );
}
