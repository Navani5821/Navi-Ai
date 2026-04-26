import React from 'react';
import { motion } from 'framer-motion';

const MetallicText = () => {
  return (
    <motion.div
      className="fixed inset-0 flex items-center justify-center pointer-events-none -z-5 select-none"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.5 }}
    >
      <motion.h1
        className="text-[20vw] font-black metallic-text-animated opacity-[0.07] tracking-wider"
        style={{ fontFamily: 'system-ui, sans-serif' }}
        animate={{
          scale: [1, 1.02, 1],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >
        NAVI
      </motion.h1>
    </motion.div>
  );
};

export default MetallicText;
