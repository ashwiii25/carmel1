import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const heroImages = [
  "/carmel_dept/Nursing-Department-580x360.webp",
  "/carmel_dept/Intensive-Care-Units-580x360.webp",
  "/carmel_dept/Emergency-Medicine-580x360.webp",
  "/carmel_dept/Radiology-580x360.webp"
];

export default function BackgroundSlideshow() {
  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % heroImages.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="fixed inset-0 z-0 pointer-events-none bg-slate-950 overflow-hidden">
      <AnimatePresence mode="popLayout">
        <motion.img
          key={currentImage}
          src={heroImages[currentImage]}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 0.85, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 2, ease: "easeInOut" }}
          className="absolute inset-0 w-full h-full object-cover"
        />
      </AnimatePresence>
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/40 to-slate-950/80" />
      <div className="absolute inset-0 bg-black/20" />
    </div>
  );
}
