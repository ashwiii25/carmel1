import { motion } from 'motion/react';
import { HeartPulse, Brain, Baby, Bone, Droplets, Stethoscope, Eye, Activity, ChevronRight, Scissors, Microscope, Syringe, Pill } from 'lucide-react';

const departments = [
  { name: 'Cardiology', icon: HeartPulse, desc: 'Advanced heart care and complex cardiovascular interventions.', image: '/carmel_dept/Cardiology-580x360.webp' },
  { name: 'Psychiatry', icon: Brain, desc: 'Comprehensive central and peripheral nervous system treatments.', image: '/carmel_dept/Psychiatry-580x360.webp' },
  { name: 'Paediatrics', icon: Baby, desc: 'Tender, expert care specialized for neonates and children.', image: '/carmel_dept/Paediatrics-580x360.webp' },
  { name: 'Orthopaedics', icon: Bone, desc: 'Joint replacements and advanced orthopedic trauma healing.', image: '/carmel_dept/Orthopaedics-580x360.webp' },
  { name: 'Dialysis', icon: Droplets, desc: 'Comprehensive kidney therapies and advanced dialysis units.', image: '/carmel_dept/Dialysis-580x360.webp' },
  { name: 'General Medicine', icon: Stethoscope, desc: 'Primary clinical evaluation, diagnostics, and management.', image: '/carmel_dept/General-Medicine-580x360.webp' },
  { name: 'Ophthalmology', icon: Eye, desc: 'Complete eye care and precision vision restoration surgeries.', image: '/carmel_dept/Ophthalmology-580x360.webp' },
  { name: 'Emergency', icon: Activity, desc: '24/7 critical care, rapid response, and life-saving trauma support.', image: '/carmel_dept/Emergency-Medicine-580x360.webp' },
  { name: 'Gynaecology', icon: Scissors, desc: 'Comprehensive care for women including maternity and surgical procedures.', image: '/carmel_dept/Gynaecology-580x360.webp' },
  { name: 'Radiology', icon: Microscope, desc: 'Advanced diagnostic imaging including MRI, CT, and Ultrasound.', image: '/carmel_dept/Radiology-580x360.webp' },
  { name: 'Dental', icon: Syringe, desc: 'Precision dental care and orthodontics for all age groups.', image: '/carmel_dept/Dental-580x360.webp' },
  { name: 'Pharmacy', icon: Pill, desc: '24/7 pharmacy services with a wide range of medications.', image: '/carmel_dept/Pharmacy-580x360.webp' },
];

const getIconAnimation = (name: string, index: number) => {
  switch (name) {
    case 'Cardiology':
      return {
        animate: { scale: [1, 1.2, 1, 1.2, 1] },
        transition: { duration: 1.5, repeat: Infinity, ease: "easeInOut", repeatDelay: 1.5, delay: index * 0.1 }
      };
    case 'Psychiatry':
      return {
        animate: { scale: [1, 1.05, 1, 1.02, 1], opacity: [0.7, 1, 0.7, 0.9, 0.7] },
        transition: { duration: 2, repeat: Infinity, ease: "easeInOut", delay: index * 0.1 }
      };
    case 'Paediatrics':
      return {
        animate: { rotate: [-15, 15, -15] },
        transition: { duration: 3, repeat: Infinity, ease: "easeInOut", delay: index * 0.1 }
      };
    case 'Orthopaedics':
      return {
        animate: { rotate: [0, -15, 0, 15, 0], x: [0, -1, 0, 1, 0] },
        transition: { duration: 3.5, repeat: Infinity, ease: "easeInOut", repeatDelay: 0.5, delay: index * 0.1 }
      };
    case 'Dialysis':
      return {
        animate: { y: [0, -3, 0], scaleY: [1, 1.1, 1], scaleX: [1, 0.9, 1] },
        transition: { duration: 2.5, repeat: Infinity, ease: "easeInOut", delay: index * 0.1 }
      };
    case 'General Medicine':
      return {
        animate: { rotate: [-12, 12, -12], y: [0, -2, 0, -2, 0] },
        transition: { duration: 3, repeat: Infinity, ease: "easeInOut", delay: index * 0.1 }
      };
    case 'Ophthalmology':
      return {
        animate: { scaleY: [1, 1, 0.1, 1] },
        transition: { duration: 4, repeat: Infinity, ease: "easeInOut", times: [0, 0.9, 0.95, 1], delay: index * 0.1 }
      };
    case 'Emergency':
      return {
        animate: { scale: [1, 1.15, 1], opacity: [0.8, 1, 0.8] },
        transition: { duration: 1, repeat: Infinity, ease: "easeInOut", delay: index * 0.1 }
      };
    case 'Gynaecology':
      return {
        animate: { rotate: [0, 5, 0, -5, 0] },
        transition: { duration: 4, repeat: Infinity, ease: "easeInOut", delay: index * 0.1 }
      };
    case 'Radiology':
      return {
        animate: { opacity: [0.5, 1, 0.5], scale: [0.95, 1, 0.95] },
        transition: { duration: 2, repeat: Infinity, ease: "easeInOut", delay: index * 0.1 }
      };
    case 'Pharmacy':
      return {
        animate: { rotateY: [0, 180, 360] },
        transition: { duration: 5, repeat: Infinity, ease: "linear", delay: index * 0.1 }
      };
    default:
      return {
        animate: { y: [0, -3, 0] },
        transition: { duration: 4, repeat: Infinity, ease: "easeInOut", delay: index * 0.1 }
      };
  }
};

export default function Departments() {
  return (
    <section id="specialities" className="py-24 lg:py-40 bg-transparent relative z-10">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20 lg:mb-24">
          <div className="max-w-2xl">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-[0.65rem] font-bold tracking-[0.2em] text-teal-300 uppercase mb-4"
            >
              Centers of Excellence
            </motion.h2>
            <motion.h3 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl lg:text-6xl font-display font-black text-white leading-[1.1]"
            >
              Our Clinical <span className="text-teal-400 block italic font-bold mt-2">Specialities</span>
            </motion.h3>
          </div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="hidden md:block mb-4"
          >
            <button className="flex items-center gap-3 group text-[0.7rem] font-bold tracking-widest uppercase text-white/60 hover:text-white transition-colors">
              View All Departments
              <span className="w-12 h-px bg-white/30 group-hover:bg-white group-hover:translate-x-2 transition-all duration-300" />
            </button>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-y-16 gap-x-8 lg:gap-x-12">
          {departments.slice(0, 8).map((dept, i) => (
            <motion.div
              key={dept.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.1, ease: "easeOut" }}
              className="group flex flex-col items-start cursor-pointer"
            >
              <div className="relative w-full aspect-[16/10] rounded-3xl overflow-hidden mb-8 shadow-sm">
                <img 
                  src={dept.image} 
                  alt={dept.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-60" />
                <div className="absolute top-4 left-4 w-12 h-12 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white/80 group-hover:text-teal-300 transition-all duration-500 group-hover:bg-teal-500/20">
                  <motion.div
                    {...getIconAnimation(dept.name, i)}
                  >
                    <dept.icon className="w-5 h-5 stroke-[1.5]" />
                  </motion.div>
                </div>
              </div>
              
              <h4 className="text-2xl font-display font-bold text-white mb-4 group-hover:text-teal-300 transition-colors">{dept.name}</h4>
              <p className="text-white/70 text-sm leading-relaxed font-light mb-8 flex-1 pr-4">
                {dept.desc}
              </p>
              
              <button className="flex items-center gap-2 text-[0.65rem] font-bold tracking-widest uppercase text-white/50 group-hover:text-white transition-colors">
                Explore <ChevronRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
              </button>
              
              <div className="w-full h-px bg-gradient-to-r from-white/10 to-transparent mt-10 group-hover:from-teal-400/50 transition-colors duration-500" />
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-16 sm:mt-20 md:hidden text-center"
        >
          <button className="px-8 py-4 rounded-full border border-white/30 text-white text-[0.7rem] font-bold tracking-widest uppercase hover:bg-white hover:text-slate-900 transition-all shadow-sm">
            View All Departments
          </button>
        </motion.div>
      </div>
    </section>
  );
}
