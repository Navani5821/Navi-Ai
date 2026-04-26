import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const Robot = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [eyeOffset, setEyeOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
      
      // Calculate eye movement (clamped)
      const robotRect = { x: window.innerWidth - 100, y: window.innerHeight - 100 };
      const dx = (e.clientX - robotRect.x) / window.innerWidth;
      const dy = (e.clientY - robotRect.y) / window.innerHeight;
      setEyeOffset({
        x: Math.max(-3, Math.min(3, dx * 6)),
        y: Math.max(-3, Math.min(3, dy * 6)),
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <motion.div
      className="fixed bottom-6 right-6 z-30 pointer-events-none"
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.5, type: 'spring', damping: 15 }}
    >
      <motion.div
        animate={{
          y: [0, -5, 0],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >
        <svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Robot body */}
          <rect x="20" y="25" width="40" height="35" rx="8" fill="url(#robotGradient)" stroke="rgba(99, 102, 241, 0.3)" strokeWidth="1.5"/>
          
          {/* Head */}
          <rect x="25" y="10" width="30" height="20" rx="6" fill="url(#robotGradient2)" stroke="rgba(99, 102, 241, 0.3)" strokeWidth="1.5"/>
          
          {/* Antenna */}
          <line x1="40" y1="10" x2="40" y2="4" stroke="rgba(99, 102, 241, 0.4)" strokeWidth="2" strokeLinecap="round"/>
          <motion.circle
            cx="40" cy="4" r="3"
            fill="rgba(99, 102, 241, 0.6)"
            animate={{ opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          
          {/* Eyes with mouse tracking */}
          <circle cx="33" cy="20" r="5" fill="white" stroke="rgba(99, 102, 241, 0.2)" strokeWidth="1"/>
          <motion.circle
            cx={33 + eyeOffset.x}
            cy={20 + eyeOffset.y}
            r="2.5"
            fill="#6366f1"
          />
          
          <circle cx="47" cy="20" r="5" fill="white" stroke="rgba(99, 102, 241, 0.2)" strokeWidth="1"/>
          <motion.circle
            cx={47 + eyeOffset.x}
            cy={20 + eyeOffset.y}
            r="2.5"
            fill="#6366f1"
          />
          
          {/* Mouth */}
          <rect x="34" y="28" width="12" height="2" rx="1" fill="rgba(99, 102, 241, 0.5)"/>
          
          {/* Arms */}
          <motion.path
            d="M20 40 Q12 45 15 52"
            stroke="rgba(99, 102, 241, 0.3)"
            strokeWidth="2.5"
            strokeLinecap="round"
            fill="none"
            animate={{ d: ['M20 40 Q12 45 15 52', 'M20 40 Q10 42 13 50', 'M20 40 Q12 45 15 52'] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.path
            d="M60 40 Q68 45 65 52"
            stroke="rgba(99, 102, 241, 0.3)"
            strokeWidth="2.5"
            strokeLinecap="round"
            fill="none"
            animate={{ d: ['M60 40 Q68 45 65 52', 'M60 40 Q70 42 67 50', 'M60 40 Q68 45 65 52'] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
          />
          
          {/* Gradients */}
          <defs>
            <linearGradient id="robotGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="rgba(255, 255, 255, 0.9)"/>
              <stop offset="100%" stopColor="rgba(226, 232, 240, 0.8)"/>
            </linearGradient>
            <linearGradient id="robotGradient2" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="rgba(255, 255, 255, 0.95)"/>
              <stop offset="100%" stopColor="rgba(241, 245, 249, 0.85)"/>
            </linearGradient>
          </defs>
        </svg>
      </motion.div>
    </motion.div>
  );
};

export default Robot;
