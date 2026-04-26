import React from 'react';
import { motion } from 'framer-motion';
import { User, Bot } from 'lucide-react';

const MessageBubble = ({ message, index }) => {
  const isUser = message.role === 'user';
  
  return (
    <motion.div
      className={`flex gap-4 ${isUser ? 'flex-row-reverse' : 'flex-row'} items-start`}
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ 
        duration: 0.4, 
        delay: index * 0.1,
        type: "spring",
        damping: 20
      }}
      layout
    >
      {/* Avatar */}
      <motion.div
        className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center shadow-md ${
          isUser 
            ? 'bg-gradient-to-br from-indigo-400 to-purple-400 text-white' 
            : 'bg-gradient-to-br from-sky-400 to-indigo-400 text-white'
        }`}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: index * 0.1 + 0.2, type: "spring" }}
      >
        {isUser ? <User size={16} /> : <Bot size={16} />}
      </motion.div>

      {/* Message Content */}
      <motion.div
        className={`relative max-w-[80%] p-4 rounded-2xl shadow-sm border ${
          isUser
            ? 'bg-white/70 border-white/60 rounded-tr-sm ml-auto'
            : 'bg-white/50 border-white/40 rounded-tl-sm'
        }`}
        whileHover={{ scale: 1.01 }}
        transition={{ type: "spring", stiffness: 400 }}
      >
        <p className="text-sm leading-relaxed whitespace-pre-wrap text-navi-800">
          {message.content}
        </p>
        
        {/* Timestamp */}
        <motion.span 
          className="text-[10px] text-navi-400 mt-2 block"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </motion.span>

        {/* Glass shimmer effect */}
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full animate-[shimmer_2s_infinite] pointer-events-none" />
      </motion.div>
    </motion.div>
  );
};

export default MessageBubble;

