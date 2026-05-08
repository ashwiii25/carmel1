import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, MessageSquare, Stethoscope, FilePlus2, PhoneCall } from 'lucide-react';
import { useState } from 'react';

const utilities = [
  { icon: MessageSquare, label: 'Contact Us', color: 'bg-medical-700' },
  { icon: Stethoscope, label: 'Find Doctor', color: 'bg-teal-600' },
  { icon: FilePlus2, label: 'Health Packages', color: 'bg-slate-700' },
  { icon: PhoneCall, label: 'Emergency', color: 'bg-[#991b1b]' },
];

export default function QuickAccess() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Desktop Floating Panel (Right Side) */}
      <div className="fixed right-0 top-1/2 -translate-y-1/2 z-50 hidden md:flex flex-col items-end">
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="bg-white text-medical-900 p-4 rounded-l-[1.5rem] shadow-[0_10px_40px_-10px_rgba(0,0,0,0.15)] border border-slate-100 -mr-1 flex items-center justify-center hover:bg-medical-50 transition-colors"
        >
          {isOpen ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
        </button>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ x: 100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 100, opacity: 0 }}
              className="absolute right-16 top-1/2 -translate-y-1/2 bg-[#FCFBFA] p-3 rounded-[2rem] shadow-2xl flex flex-col gap-2 border border-slate-200"
            >
              {utilities.map((item, i) => (
                <button
                  key={i}
                  className="flex items-center gap-4 p-3 w-[220px] rounded-[1.5rem] hover:bg-white transition-colors group text-left border border-transparent hover:border-slate-100 hover:shadow-sm"
                >
                  <div className={`p-3 rounded-[1rem] ${item.color} text-white shadow-md group-hover:scale-105 transition-transform`}>
                    <item.icon className="w-4 h-4 stroke-[1.5]" />
                  </div>
                  <span className="font-bold text-[0.65rem] tracking-widest uppercase text-slate-600 group-hover:text-medical-800 transition-colors">
                    {item.label}
                  </span>
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Mobile Floating Bottom Bar */}
      <div className="md:hidden fixed bottom-6 left-4 right-4 z-[100] rounded-[2rem] bg-white/95 p-3 shadow-[0_10px_40px_-5px_rgba(0,0,0,0.15)] flex justify-between items-center border border-slate-200 backdrop-blur-3xl">
        {utilities.map((item, i) => (
          <button key={i} className="flex flex-col items-center gap-2 w-full relative group">
            <div className={`p-3.5 rounded-full ${item.color} text-white shadow-lg active:scale-95 transition-transform`}>
              <item.icon className="w-4 h-4 stroke-[1.5]" />
            </div>
            <span className="text-[9px] font-bold text-slate-600 tracking-widest uppercase leading-none text-center px-1 transition-colors">{item.label}</span>
          </button>
        ))}
      </div>
    </>
  );
}
