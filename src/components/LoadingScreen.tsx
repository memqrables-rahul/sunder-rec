import React from 'react';
import { motion } from 'framer-motion';

export function LoadingScreen() {
  return (
    <motion.div
      className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-[#1a110b]"
      exit={{ opacity: 0 }}
      transition={{ duration: 1.4, ease: 'easeInOut' }}
    >
      <div className="relative flex items-center justify-center">
        <motion.div
          className="absolute w-24 h-24 rounded-full border-t-2 border-b-2 border-[#bf953f] opacity-30"
          animate={{ rotate: 360 }}
          transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
        />
        <motion.div
          className="absolute w-16 h-16 rounded-full border-l-2 border-r-2 border-[#fcf6ba] opacity-50"
          animate={{ rotate: -360 }}
          transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
        />
        <div className="w-8 h-8 rounded-full bg-[#bf953f] blur-md animate-pulse opacity-60" />
      </div>
      <motion.p
        className="mt-8 font-['Playfair_Display'] text-[#fcf6ba] text-lg tracking-[0.2em] uppercase opacity-80"
        animate={{ opacity: [0.4, 1, 0.4] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      >
        Gathering Memories
      </motion.p>
    </motion.div>
  );
}
