import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const HeroScene = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [eyeOffset, setEyeOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
      
      // Robot is positioned center-right of screen
      const robotCenterX = window.innerWidth * 0.65;
      const robotCenterY = window.innerHeight * 0.5;
      const dx = (e.clientX - robotCenterX) / window.innerWidth;
      const dy = (e.clientY - robotCenterY) / window.innerHeight;
      setEyeOffset({
        x: Math.max(-4, Math.min(4, dx * 8)),
        y: Math.max(-3, Math.min(3, dy * 6)),
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none -z-5 select-none overflow-hidden flex items-center justify-center">
      {/* NAVI Text */}
      <motion.div
        className="relative flex items-center justify-center"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease: 'easeOut' }}
      >
        <motion.h1
          className="text-[18vw] font-black tracking-wider"
          style={{
            fontFamily: 'system-ui, sans-serif',
            background: 'linear-gradient(135deg, #e8e8e8 0%, #b0b0b0 15%, #f5f5f5 30%, #a0a0a0 45%, #d8d8d8 60%, #909090 75%, #c8c8c8 90%, #e0e0e0 100%)',
            backgroundSize: '200% auto',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.15)) drop-shadow(0 0 30px rgba(99, 102, 241, 0.1))',
            animation: 'metallic-shine 3s linear infinite',
          }}
          animate={{
            scale: [1, 1.01, 1],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          NAVI
        </motion.h1>

        {/* Big Robot Leaning on NAVI */}
        <motion.div
          className="absolute -right-[8vw] bottom-[2vw]"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5, duration: 0.8, type: 'spring' }}
        >
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          >
            <svg width="22vw" height="22vw" viewBox="0 0 300 300" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* Robot Body - Leaning pose */}
              <g transform="rotate(-8 150 150)">
                {/* Main body */}
                <rect x="80" y="100" width="100" height="110" rx="20" fill="url(#bigRobotBody)" stroke="rgba(99, 102, 241, 0.25)" strokeWidth="2"/>
                
                {/* Chest panel */}
                <rect x="95" y="120" width="70" height="50" rx="10" fill="rgba(255,255,255,0.6)" stroke="rgba(99, 102, 241, 0.15)" strokeWidth="1"/>
                <motion.rect
                  x="110" y="135" width="40" height="20" rx="5"
                  fill="rgba(99, 102, 241, 0.2)"
                  animate={{ opacity: [0.3, 0.6, 0.3] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
                
                {/* Head */}
                <rect x="95" y="45" width="70" height="60" rx="18" fill="url(#bigRobotHead)" stroke="rgba(99, 102, 241, 0.25)" strokeWidth="2"/>
                
                {/* Antenna */}
                <line x1="130" y1="45" x2="130" y2="20" stroke="rgba(99, 102, 241, 0.4)" strokeWidth="3" strokeLinecap="round"/>
                <motion.circle
                  cx="130" cy="18" r="6"
                  fill="rgba(99, 102, 241, 0.7)"
                  animate={{ opacity: [0.5, 1, 0.5], scale: [1, 1.2, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                />
                
                {/* Eyes - Mouse responsive */}
                <ellipse cx="115" cy="70" rx="10" ry="12" fill="white" stroke="rgba(99, 102, 241, 0.2)" strokeWidth="1"/>
                <motion.ellipse
                  cx={115 + eyeOffset.x}
                  cy={70 + eyeOffset.y}
                  rx="5" ry="6"
                  fill="#6366f1"
                />
                
                <ellipse cx="145" cy="70" rx="10" ry="12" fill="white" stroke="rgba(99, 102, 241, 0.2)" strokeWidth="1"/>
                <motion.ellipse
                  cx={145 + eyeOffset.x}
                  cy={70 + eyeOffset.y}
                  rx="5" ry="6"
                  fill="#6366f1"
                />
                
                {/* Mouth */}
                <motion.path
                  d="M 120 92 Q 130 98 140 92"
                  stroke="rgba(99, 102, 241, 0.5)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  fill="none"
                  animate={{ d: ['M 120 92 Q 130 98 140 92', 'M 120 94 Q 130 100 140 94', 'M 120 92 Q 130 98 140 92'] }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                />
                
                {/* Left arm - Leaning on NAVI */}
                <motion.path
                  d="M80 130 Q40 140 20 160"
                  stroke="url(#bigRobotArm)"
                  strokeWidth="12"
                  strokeLinecap="round"
                  fill="none"
                />
                {/* Hand resting */}
                <circle cx="18" cy="162" r="10" fill="url(#bigRobotHand)" stroke="rgba(99, 102, 241, 0.2)" strokeWidth="1"/>
                
                {/* Right arm */}
                <motion.path
                  d="M180 130 Q220 140 240 120"
                  stroke="url(#bigRobotArm)"
                  strokeWidth="12"
                  strokeLinecap="round"
                  fill="none"
                  animate={{ d: ['M180 130 Q220 140 240 120', 'M180 130 Q225 135 242 118', 'M180 130 Q220 140 240 120'] }}
                  transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                />
                <circle cx="242" cy="118" r="10" fill="url(#bigRobotHand)" stroke="rgba(99, 102, 241, 0.2)" strokeWidth="1"/>
                
                {/* Legs */}
                <rect x="95" y="205" width="25" height="50" rx="8" fill="url(#bigRobotLeg)" stroke="rgba(99, 102, 241, 0.2)" strokeWidth="1"/>
                <rect x="140" y="205" width="25" height="50" rx="8" fill="url(#bigRobotLeg)" stroke="rgba(99, 102, 241, 0.2)" strokeWidth="1"/>
                
                {/* Feet */}
                <ellipse cx="107" cy="260" rx="18" ry="10" fill="url(#bigRobotFoot)" stroke="rgba(99, 102, 241, 0.2)" strokeWidth="1"/>
                <ellipse cx="152" cy="260" rx="18" ry="10" fill="url(#bigRobotFoot)" stroke="rgba(99, 102, 241, 0.2)" strokeWidth="1"/>
              </g>
              
              {/* Gradients */}
              <defs>
                <linearGradient id="bigRobotBody" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="rgba(255, 255, 255, 0.95)"/>
                  <stop offset="50%" stopColor="rgba(241, 245, 249, 0.9)"/>
                  <stop offset="100%" stopColor="rgba(226, 232, 240, 0.85)"/>
                </linearGradient>
                <linearGradient id="bigRobotHead" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="rgba(255, 255, 255, 0.98)"/>
                  <stop offset="100%" stopColor="rgba(241, 245, 249, 0.9)"/>
                </linearGradient>
                <linearGradient id="bigRobotArm" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="rgba(226, 232, 240, 0.9)"/>
                  <stop offset="100%" stopColor="rgba(203, 213, 225, 0.85)"/>
                </linearGradient>
                <linearGradient id="bigRobotHand" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="rgba(255, 255, 255, 0.9)"/>
                  <stop offset="100%" stopColor="rgba(226, 232, 240, 0.85)"/>
                </linearGradient>
                <linearGradient id="bigRobotLeg" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="rgba(241, 245, 249, 0.9)"/>
                  <stop offset="100%" stopColor="rgba(203, 213, 225, 0.85)"/>
                </linearGradient>
                <linearGradient id="bigRobotFoot" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="rgba(255, 255, 255, 0.9)"/>
                  <stop offset="100%" stopColor="rgba(226, 232, 240, 0.85)"/>
                </linearGradient>
              </defs>
            </svg>
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default HeroScene;
