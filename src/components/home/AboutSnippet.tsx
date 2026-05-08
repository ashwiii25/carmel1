import { motion } from 'motion/react';
import { Target, Eye, HeartHandshake } from 'lucide-react';

export default function AboutSnippet() {
  return (
    <section id="about-us" className="pt-24 pb-24 lg:pt-32 lg:pb-32 bg-transparent relative z-10">
      {/* Soft background decor */}
      <div className="absolute right-0 top-1/4 w-[400px] h-[400px] bg-teal-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute -left-20 bottom-1/4 w-[300px] h-[300px] bg-sky-500/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-12 gap-16 lg:gap-24 items-center">
          
          {/* Content Side */}
          <div className="lg:col-span-6 lg:order-2 text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-[0.65rem] font-bold tracking-[0.2em] text-teal-300 uppercase mb-4 text-left">Our Philosophy</h2>
              <h3 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-display font-black text-white leading-[1.1] mb-8 text-left">
                Healing with <br /><span className="text-teal-400 italic font-bold">Profound Compassion</span>
              </h3>
              <p className="text-base sm:text-lg text-white/70 mb-10 leading-relaxed font-light">
                At Carmel Hospital, we stand by our core values of Love, Service, Life, and Sacrifice. We are dedicated to providing accessible, international-standard healthcare to our community, blending cutting-edge science with a deeply human touch.
              </p>
            </motion.div>

            <div className="space-y-6 text-left">
              {[
                { icon: Target, title: 'Our Mission', desc: 'To provide compassionate, comprehensive, and quality healthcare.' },
                { icon: Eye, title: 'Our Vision', desc: 'To be a center of excellence, combining advanced technology with human touch.' },
                { icon: HeartHandshake, title: 'Our Values', desc: 'Love, Service, Life, and Sacrifice form our unbreakable foundation.' }
              ].map((item, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, delay: i * 0.15 }}
                  className="group flex gap-6 items-start"
                >
                  <div className="shrink-0 mt-1">
                    <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/60 group-hover:border-teal-400 group-hover:text-teal-400 transition-colors duration-500">
                      <item.icon className="w-4 h-4 stroke-[1.5]" />
                    </div>
                  </div>
                  <div>
                    <h4 className="text-lg font-display font-bold text-white mb-2">{item.title}</h4>
                    <p className="text-sm text-white/70 leading-relaxed font-light">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.button 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-12 px-8 py-4 rounded-full border border-white/30 text-white text-[0.7rem] font-bold tracking-widest uppercase hover:bg-white hover:text-slate-900 transition-all duration-300 shadow-sm"
            >
              Read Our Full Story
            </motion.button>
          </div>
          
          {/* Decorative Image Side */}
          <div className="lg:col-span-6 lg:order-1 relative mt-10 lg:mt-0">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="relative aspect-[4/5] rounded-[2rem] sm:rounded-[3rem] overflow-hidden shadow-[0_20px_60px_rgba(35,58,79,0.1)] w-full max-w-md mx-auto"
            >
              <img 
                src="/carmel_dept/CCU-580x360.webp" 
                alt="Hospital Interior" 
                className="w-full h-full object-cover transition-transform duration-[2s] hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-medical-900/40 via-transparent to-transparent" />
            </motion.div>

            {/* Overlapping Info Box */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="absolute left-0 lg:-left-12 bottom-12 bg-white/10 backdrop-blur-xl p-8 rounded-[2rem] max-w-[240px] z-10 shadow-2xl border border-white/20 hidden sm:flex flex-col gap-3"
            >
              <p className="text-5xl font-display font-medium text-white">50+</p>
              <p className="text-[0.65rem] font-bold tracking-widest uppercase text-white/70">Years of Trusted Healing</p>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
