import React from 'react';
import { motion } from 'framer-motion';
import { Bot } from 'lucide-react';

const TypingIndicator = () => {
  const dots = [0, 1, 2];
  
  return (
    <motion.div
      className="flex gap-4 items-start"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 10 }}
    >
      {/* Avatar */}
      <div className="shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-sky-400 to-indigo-400 flex items-center justify-center text-white shadow-md">
        <Bot size={16} />
      </div>

      {/* Typing Bubble */}
      <div className="bg-white/50 backdrop-blur-xl border border-white/40 p-4 rounded-2xl rounded-tl-sm min-w-[80px] shadow-sm">
        <div className="flex gap-1.5 items-center h-5">
          {dots.map((dot) => (
            <motion.div
              key={dot}
              className="w-2 h-2 rounded-full bg-indigo-400"
              animate={{
                y: [0, -6, 0],
                opacity: [0.4, 1, 0.4],
              }}
              transition={{
                duration: 1.2,
                repeat: Infinity,
                delay: dot * 0.2,
                ease: "easeInOut",
              }}
            />
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default TypingIndicator;

