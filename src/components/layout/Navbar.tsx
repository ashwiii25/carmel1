import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Phone, Menu, X, ChevronDown } from 'lucide-react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className={`absolute top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled ? 'bg-white/95 backdrop-blur-xl border-b border-white/20 py-2.5 shadow-sm' : 'bg-transparent py-5 lg:py-8'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center gap-3 sm:gap-4 cursor-pointer group">
            <img 
              src="/carmel_dept/main_logo-1-scaled.webp" 
              alt="Carmel Hospital Logo" 
              className="h-16 sm:h-20 w-auto object-contain transition-all duration-300"
            />
          </div>

          {/* Actions (Menu) */}
          <div className="flex items-center gap-4 sm:gap-6 lg:gap-8">
            {/* Menu Toggle */}
            <button
              className="flex items-center group outline-none"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              <div className={`w-10 h-10 shrink-0 rounded-full flex items-center justify-center transition-colors shadow-sm duration-300 ${
                isScrolled ? 'bg-white border border-slate-100 text-slate-700 group-hover:bg-slate-50' : 'bg-white/10 backdrop-blur-md border border-white/20 text-white group-hover:bg-white/20'
              }`}>
                {isMobileMenuOpen ? <X className="w-4 h-4 stroke-[2]" /> : <Menu className="w-4 h-4 stroke-[2]" />}
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full right-6 sm:right-8 lg:right-10 w-[calc(100%-3rem)] sm:w-80 mt-3 bg-white/[0.32] backdrop-blur-2xl rounded-[2rem] shadow-[0_20px_40px_rgba(0,0,0,0.1)] border border-white/20 overflow-hidden p-5 origin-top-right"
          >
            <div className="flex flex-col gap-2">
              {['Specialities', 'Services', 'Our Doctors', 'About Us'].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase().replace(' ', '-')}`}
                  className="text-slate-800 text-sm font-medium tracking-wide py-4 px-4 rounded-2xl hover:bg-[#FCFBFA] hover:text-medical-800 transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item}
                </a>
              ))}
              <hr className="border-slate-100 my-2" />
              <a href="tel:04842624444" className="flex items-center justify-center gap-3 bg-[#8b1818] text-white px-6 py-4 rounded-2xl">
                <Phone className="w-4 h-4" />
                <div className="flex flex-col items-start leading-tight">
                  <span className="text-[0.65rem] font-bold tracking-[0.15em] uppercase opacity-80">Emergency Contact</span>
                  <span className="font-medium text-base">0484 262 4444</span>
                </div>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
