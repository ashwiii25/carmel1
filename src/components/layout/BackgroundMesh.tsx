import { motion } from 'motion/react';

export default function BackgroundMesh() {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
      {/* Mesh Gradients - High-end premium feel */}
      <motion.div
        animate={{
          x: [0, 40, -20, 0],
          y: [0, -30, 20, 0],
          scale: [1, 1.1, 0.9, 1],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute top-[-15%] right-[-5%] w-[60vw] h-[60vw] min-w-[600px] min-h-[600px] rounded-full bg-stone-200/50 blur-[150px] opacity-30"
      />
      <motion.div
        animate={{
          x: [0, -50, 30, 0],
          y: [0, 40, -20, 0],
          scale: [1, 0.9, 1.1, 1],
        }}
        transition={{
          duration: 35,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute top-[20%] left-[-15%] w-[70vw] h-[70vw] min-w-[700px] min-h-[700px] rounded-full bg-teal-100/40 blur-[160px] opacity-25"
      />
      <motion.div
        animate={{
          x: [0, 30, -20, 0],
          y: [0, 40, -30, 0],
        }}
        transition={{
          duration: 32,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute bottom-[-20%] right-[15%] w-[60vw] h-[60vw] min-w-[650px] min-h-[650px] rounded-full bg-orange-100/30 blur-[140px] opacity-20"
      />
    </div>
  );
}
