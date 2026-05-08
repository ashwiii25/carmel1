import { motion } from 'motion/react';
import { Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Samuel Joseph',
    context: 'Cardiac Patient',
    text: 'The care I received at Carmel Hospital was exceptional. The doctors were not only highly skilled but genuinely compassionate. They saved my life.',
    image: '/carmel_doc/sam.webp'
  },
  {
    name: 'Sreejith Kumar',
    context: 'Maternity Support',
    text: 'Welcoming our first child here was a beautiful experience. The nurses and doctors made sure we were comfortable and well-informed at every step.',
    image: '/carmel_doc/sree.webp'
  },
  {
    name: 'Anagha Nair',
    context: 'General Surgery',
    text: 'State-of-the-art facilities with a deeply human touch. My recovery was smooth, and the physiotherapy team was wonderful.',
    image: '/carmel_doc/anagha.webp'
  }
];

export default function Testimonials() {
  return (
    <section className="py-24 lg:py-40 bg-transparent relative z-10">
      <div className="absolute top-0 inset-x-0 h-[400px] bg-gradient-to-b from-slate-900/10 to-transparent pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20 lg:mb-24">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[0.65rem] font-bold tracking-[0.2em] text-teal-300 uppercase mb-4"
          >
            Patient Stories
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-[4rem] font-display font-black text-white leading-[1.1] mb-6"
          >
            Healing Delivered with <span className="text-teal-400 italic font-bold block">Compassion</span>
          </motion.h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((item, i) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.1, ease: 'easeOut' }}
              className="bg-white/10 backdrop-blur-lg p-8 sm:p-10 rounded-[2.5rem] shadow-sm border border-white/20 hover:shadow-2xl hover:-translate-y-2 hover:bg-white/20 transition-all duration-500 relative group"
            >
              <Quote className="absolute top-10 right-10 w-12 h-12 fill-white/5 text-white/10 group-hover:text-white/20 group-hover:fill-white/10 transition-colors duration-500" />
              
              <div className="flex items-center gap-5 mb-8 relative z-10">
                <img src={item.image} alt={item.name} className="w-16 h-16 rounded-full object-cover shadow-sm group-hover:scale-110 transition-transform duration-500" />
                <div>
                  <h4 className="font-display font-bold text-lg text-white mb-1">{item.name}</h4>
                  <p className="text-[0.65rem] font-bold tracking-widest uppercase text-teal-300">{item.context}</p>
                </div>
              </div>
              
              <p className="text-white/80 leading-relaxed font-light relative z-10">
                "{item.text}"
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
