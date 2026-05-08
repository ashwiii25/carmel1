import { motion } from 'motion/react';
import { Microscope, TestTube2, ActivitySquare, Pill } from 'lucide-react';

export default function Services() {
  return (
    <section id="services" className="py-24 lg:py-40 bg-transparent text-white relative">
      <div className="absolute top-1/4 right-0 w-[600px] h-[600px] bg-teal-800/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end text-left mb-16 gap-8">
          <div className="max-w-2xl">
            <h2 className="text-[0.65rem] font-bold tracking-[0.2em] text-teal-300 uppercase mb-4">Diagnostics & Support</h2>
            <h3 className="text-4xl sm:text-5xl lg:text-[4rem] font-display font-black leading-[1.1] mb-6">
              Advanced Clinical <span className="text-teal-400 italic font-bold block">Services & Care</span>
            </h3>
            <p className="text-slate-400 text-lg max-w-xl lg:mx-0 font-light leading-relaxed">
              Equipped with cutting-edge technology to provide accurate diagnostics and comprehensive support services for your holistic recovery.
            </p>
          </div>
          <button className="shrink-0 px-8 py-4 rounded-full border border-slate-700 text-white text-[0.7rem] font-bold tracking-widest uppercase hover:bg-white hover:text-medical-950 transition-all duration-300 w-full sm:w-auto text-center shadow-md">
            View All Services
          </button>
        </div>

        {/* Bento Grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="md:col-span-2 bg-white/5 backdrop-blur-xl border border-white/10 p-8 sm:p-12 rounded-[2rem] sm:rounded-[3rem] relative overflow-hidden group hover:bg-white/10 transition-colors duration-500 shadow-xl"
          >
            <div className="relative z-10 w-full sm:w-2/3">
              <div className="w-14 h-14 rounded-full bg-teal-900/40 flex items-center justify-center text-teal-400 mb-8 border border-white/5">
                <Microscope className="w-6 h-6 stroke-[1.5]" />
              </div>
              <h4 className="text-3xl font-display font-bold mb-4 text-white">Diagnostic Imaging</h4>
              <p className="text-slate-400 mb-8 leading-relaxed font-light">State-of-the-art MRI, CT Scans, Digital X-Rays, Mammography, and Ultrasound services available 24/7 with precision reporting.</p>
              <button className="text-teal-400 font-bold hover:text-white transition-colors text-[0.65rem] uppercase tracking-widest flex items-center gap-2">Explore Facilities &rarr;</button>
            </div>
            {/* Abstract visual representation */}
            <div className="absolute right-0 bottom-0 w-80 h-80 bg-gradient-to-tl from-medical-600/20 to-transparent rounded-full blur-3xl group-hover:scale-110 transition-transform duration-700" />
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="bg-white/5 backdrop-blur-xl border border-white/10 p-8 sm:p-10 rounded-[2rem] sm:rounded-[3rem] relative group hover:bg-white/10 transition-colors duration-500 flex flex-col shadow-xl"
          >
            <div className="w-14 h-14 rounded-full bg-emerald-900/30 flex items-center justify-center text-emerald-400 mb-8 border border-white/5">
              <TestTube2 className="w-6 h-6 stroke-[1.5]" />
            </div>
            <h4 className="text-2xl font-display font-bold mb-3 text-white">Laboratory</h4>
            <p className="text-slate-400 mb-8 text-sm leading-relaxed font-light flex-1">Fully automated 24-hour diagnostic laboratory for Biochemistry, Pathology, and Microbiology.</p>
            <button className="text-emerald-400 font-bold hover:text-white transition-colors text-[0.65rem] uppercase tracking-widest flex items-center gap-2">View Tests &rarr;</button>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="bg-white/5 backdrop-blur-xl border border-white/10 p-8 sm:p-10 rounded-[2rem] sm:rounded-[3rem] relative group hover:bg-white/10 transition-colors duration-500 flex flex-col shadow-xl"
          >
            <div className="w-14 h-14 rounded-full bg-orange-900/30 flex items-center justify-center text-orange-400 mb-8 border border-white/5">
              <Pill className="w-6 h-6 stroke-[1.5]" />
            </div>
            <h4 className="text-2xl font-display font-bold mb-3 text-white">24/7 Pharmacy</h4>
            <p className="text-slate-400 mb-8 text-sm leading-relaxed font-light flex-1">Well-stocked pharmacy providing quality medicines round the clock within the hospital premises.</p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="md:col-span-2 bg-white/5 backdrop-blur-xl border border-white/10 p-8 sm:p-10 rounded-[2rem] sm:rounded-[3rem] relative overflow-hidden group hover:bg-white/10 transition-colors duration-500 flex flex-col justify-center shadow-xl"
          >
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-8 relative z-10 w-full text-center sm:text-left">
              <div className="shrink-0 w-16 h-16 rounded-full bg-medical-800/40 flex items-center justify-center text-medical-300 border border-white/5 group-hover:scale-110 transition-transform duration-500">
                <ActivitySquare className="w-8 h-8 stroke-[1.5]" />
              </div>
              <div className="flex-1">
                <h4 className="text-3xl font-display font-bold mb-4 text-white">Advanced Procedures</h4>
                <p className="text-slate-400 mb-6 font-light leading-relaxed">Endoscopy, Colonoscopy, Echo Cardiogram, Doppler Studies, and advanced surgical facilities operating at global standards.</p>
                <div className="flex flex-wrap gap-2 justify-center sm:justify-start">
                  {['Endoscopy', 'Mammography', 'Dialysis'].map((tag) => (
                    <span key={tag} className="px-5 py-2 bg-slate-800/50 text-slate-300 rounded-full text-[0.65rem] tracking-widest uppercase border border-white/5">{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
