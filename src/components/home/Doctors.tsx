import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

const doctors = [
  { name: 'Dr. Vinod Thomas', spec: 'Senior Consultant Cardiology', image: '/carmel_doc/Dr.Vinod-Thomas-500x500.webp' },
  { name: 'Dr. Sr. Litty Maria', spec: 'Gynecology & Obstetrics', image: '/carmel_doc/Dr.Sr_.Litty-Maria-500x500.webp' },
  { name: 'Dr. Jimmy Jose', spec: 'Consultant Neurologist', image: '/carmel_doc/Dr.Jimmy-Jose-500x500.webp' },
  { name: 'Dr. Uma Lakshmi', spec: 'Medical Specialist', image: '/carmel_doc/Dr.Uma-Lakshmi-Damodar-500x500.webp' },
  { name: 'Dr. Vilesh Valson', spec: 'General Medicine', image: '/carmel_doc/Dr.Vilesh-Valson-500x500.webp' },
  { name: 'Dr. Yashna V', spec: 'Consultant', image: '/carmel_doc/Dr.Yashna-V.webp' },
  { name: 'Dr. Aswathy Anand', spec: 'Specialist', image: '/carmel_doc/Dr.Aswathy-Anand-500x500.webp' },
  { name: 'Dr. Mathew Issac', spec: 'Consultant', image: '/carmel_doc/Dr.Mathew-Issac-500x500.webp' },
];

export default function Doctors() {
  return (
    <section id="our-doctors" className="py-24 lg:py-40 bg-transparent relative z-10">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
        <div className="text-center max-w-3xl mx-auto mb-20 lg:mb-24">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[0.65rem] font-bold tracking-[0.2em] text-teal-300 uppercase mb-4"
          >
            Medical Experts
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-[4rem] font-display font-black text-white leading-[1.1] mb-6"
          >
            Our Renowned <span className="text-teal-400 italic font-bold block">Specialists</span>
          </motion.h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {doctors.slice(0, 4).map((doctor, i) => (
            <motion.div
              key={doctor.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.1, ease: 'easeOut' }}
              className="group relative rounded-[2rem] sm:rounded-[2.5rem] overflow-hidden cursor-pointer shadow-sm hover:shadow-2xl transition-shadow duration-500"
            >
              <div className="aspect-[3/4] overflow-hidden bg-white">
                <img 
                  src={doctor.image} 
                  alt={doctor.name} 
                  className="w-full h-full object-cover transition-transform duration-[2s] ease-out group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              
              {/* Overlay Content */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/20 to-transparent opacity-80" />
              
              <div className="absolute bottom-0 left-0 right-0 p-8 flex flex-col justify-end">
                <h4 className="text-white text-2xl font-display font-bold mb-1 drop-shadow-md group-hover:-translate-y-2 transition-transform duration-500">{doctor.name}</h4>
                <p className="text-teal-300 font-bold text-[0.65rem] tracking-widest uppercase mb-4 drop-shadow-md group-hover:-translate-y-2 transition-transform duration-500">{doctor.spec}</p>
                
                <div className="h-0 opacity-0 overflow-hidden group-hover:h-12 group-hover:opacity-100 group-hover:mt-2 transition-all duration-500 ease-out">
                  <a href="#contact" className="w-full bg-white/20 hover:bg-teal-500 text-white backdrop-blur-md py-3.5 rounded-full text-[0.65rem] tracking-widest uppercase font-bold flex items-center justify-center gap-2 transition-colors border border-white/30 hover:border-transparent">
                    Know more <ArrowRight className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <a href="#" className="inline-flex items-center gap-3 text-white/50 text-[0.7rem] font-bold tracking-widest uppercase hover:text-white transition-colors group">
            View the complete doctor directory
            <span className="w-8 h-px bg-white/30 group-hover:bg-white group-hover:translate-x-2 transition-all duration-300" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
