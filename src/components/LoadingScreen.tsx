import React from 'react';
import { motion } from 'framer-motion';

export function LoadingScreen() {
  return (
    <motion.div
      className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-[#1a110b] px-4 text-center"
      exit={{ opacity: 0 }}
      transition={{ duration: 1.4, ease: 'easeInOut' }}
    >
      {/* Spinner */}
      <div className="relative flex items-center justify-center">
        <motion.div
          className="absolute w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 rounded-full border-t-2 border-b-2 border-[#bf953f] opacity-30"
          animate={{ rotate: 360 }}
          transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
        />
        <motion.div
          className="absolute w-10 h-10 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-full border-l-2 border-r-2 border-[#fcf6ba] opacity-50"
          animate={{ rotate: -360 }}
          transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
        />
        <div className="w-4 h-4 sm:w-6 sm:h-6 md:w-8 md:h-8 rounded-full bg-[#bf953f] blur-md animate-pulse opacity-60" />
      </div>

      {/* Text */}
      <motion.p
        className="mt-6 sm:mt-8 font-['Playfair_Display'] text-sm sm:text-base md:text-lg lg:text-xl text-[#fcf6ba] tracking-[0.15em] sm:tracking-[0.2em] uppercase opacity-80 leading-relaxed"
        animate={{ opacity: [0.4, 1, 0.4] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      >
        <span className="block">Our Engagement Memories</span>
        <span className="block text-[#bf953f] mt-1">
          SundarRaj & Sugirtha
        </span>
         <span className="block text-[#bf953f] mt-1">
          06-02-2026
        </span>
      </motion.p>
    </motion.div>
  );
}