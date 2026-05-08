import { motion } from 'motion/react';
import { ArrowRight, Heart, Sparkles, UserCheck } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-[100svh] flex flex-col justify-center bg-transparent pt-32 pb-20 lg:pt-40 lg:pb-32 z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 w-full flex flex-col items-center">
        {/* Main Hero Content */}
        <div className="max-w-4xl text-center flex flex-col items-center">

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
            className="text-5xl sm:text-7xl lg:text-[6.5rem] font-display font-black text-white leading-[1.05] tracking-tight mb-8 drop-shadow-md"
          >
            Nurturing Life,<br />
            <span className="text-teal-300 font-bold italic">Inspiring Hope.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="text-lg sm:text-2xl text-slate-100 mb-10 max-w-2xl font-light leading-relaxed drop-shadow"
          >
            Delivering holistic healing and world-class medical excellence to our community, driven by profound compassion.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
            className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 w-full sm:w-auto"
          >
            <button className="w-full sm:w-auto bg-teal-500 text-white px-8 py-4 sm:py-5 rounded-full text-xs tracking-widest uppercase font-semibold flex items-center justify-center gap-3 hover:bg-teal-400 transition-all sm:hover:scale-[1.02] shadow-[0_10px_30px_rgba(20,184,166,0.3)]">
              Find a Specialist
              <ArrowRight className="w-4 h-4" />
            </button>
            <button className="w-full sm:w-auto bg-white/10 backdrop-blur-md border border-white/20 text-white px-8 py-4 sm:py-5 rounded-full text-xs tracking-widest uppercase font-semibold flex items-center justify-center hover:bg-white/20 hover:border-white/30 transition-all shadow-sm">
              Explore Treatments
            </button>
          </motion.div>
        </div>

        {/* Elegant Bento Visuals */}
        <div className="mt-20 sm:mt-32 w-full grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8 relative">
          
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
            className="md:col-span-7 relative h-[300px] sm:h-[450px] rounded-[2rem] sm:rounded-[3rem] overflow-hidden group shadow-2xl border border-white/10 backdrop-blur-sm"
          >
            <img 
              src="/carmel_dept/General-Surgery-580x360.webp" 
              alt="Advanced Medical Care"
              className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-slate-900/10 to-transparent" />
            <div className="absolute bottom-6 sm:bottom-10 left-6 sm:left-10 right-6 sm:right-10 flex justify-between items-end">
              <div>
                <p className="text-white/80 text-xs font-semibold tracking-widest uppercase mb-2 drop-shadow-md">State-of-the-Art</p>
                <p className="text-white font-display text-2xl sm:text-3xl font-bold drop-shadow-md">Advanced Operation Theaters</p>
              </div>
            </div>
          </motion.div>

          <div className="md:col-span-5 flex flex-col gap-6 lg:gap-8">
            <motion.div 
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.6, ease: "easeOut" }}
              className="flex-1 bg-teal-900/80 backdrop-blur-xl rounded-[2rem] sm:rounded-[3rem] p-8 sm:p-10 flex flex-col justify-between relative overflow-hidden group shadow-xl border border-white/10"
            >
              <div className="absolute -right-8 -top-8 w-40 h-40 bg-teal-700/50 rounded-full blur-[60px] group-hover:scale-150 transition-transform duration-1000 pointer-events-none" />
              <div className="relative z-10">
                <Heart className="w-10 h-10 text-teal-300 stroke-[1.5] mb-6" />
                <h3 className="text-white font-display text-2xl font-bold mb-2">Holistic Wellness</h3>
                <p className="text-teal-50/80 font-light text-sm leading-relaxed">Integrated healing approaches that nurture both the physical body and the spirit.</p>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.7, ease: "easeOut" }}
              className="bg-white/10 backdrop-blur-xl rounded-[2rem] sm:rounded-[3rem] p-8 sm:p-10 border border-white/20 flex items-center gap-6 shadow-xl relative overflow-hidden group"
            >
              <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center text-white shrink-0 group-hover:scale-110 transition-transform duration-500">
                <UserCheck className="w-8 h-8 stroke-[1.5]" />
              </div>
              <div>
                <p className="text-4xl font-display font-medium text-white tracking-tight">150+</p>
                <p className="text-white/70 text-xs font-semibold tracking-widest uppercase mt-1">Specialist Doctors</p>
              </div>
            </motion.div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
