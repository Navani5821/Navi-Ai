import React from 'react';
import { motion } from 'framer-motion';
import { Plus, MessageSquare, ChevronRight, X, Sparkles } from 'lucide-react';

const Sidebar = ({ 
  conversations, 
  activeConversation, 
  onSelectConversation, 
  onNewConversation,
  onClose 
}) => {
  return (
    <motion.aside
      className="fixed inset-y-0 left-0 z-40 w-72 glass-strong border-r border-white/40 lg:relative shadow-xl"
      initial={{ x: -300, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: -300, opacity: 0 }}
      transition={{ type: "spring", damping: 25, stiffness: 200 }}
    >
      <div className="flex flex-col h-full p-4">
        {/* Close Button */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Sparkles size={18} className="text-indigo-500" />
            <span className="font-bold text-navi-700">Navi AI</span>
          </div>
          <motion.button
            className="p-2 rounded-lg hover:bg-navi-200/50 transition-colors lg:hidden"
            onClick={onClose}
            whileTap={{ scale: 0.9 }}
          >
            <X size={18} className="text-navi-600" />
          </motion.button>
        </div>

        {/* New Chat Button */}
        <motion.button
          className="flex items-center gap-2 w-full p-3 mb-6 glass rounded-xl hover:bg-white/60 transition-colors text-navi-700"
          onClick={onNewConversation}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <Plus size={18} />
          <span className="font-medium">New Chat</span>
        </motion.button>

        {/* Conversations List */}
        <div className="flex-1 overflow-y-auto scrollbar-thin space-y-2">
          <h3 className="text-xs font-semibold text-navi-500 uppercase tracking-wider mb-3 px-2">
            Conversations
          </h3>
          {conversations.map((conv) => (
            <motion.button
              key={conv.id}
              className={`flex items-center gap-3 w-full p-3 rounded-xl transition-all ${
                activeConversation === conv.id
                  ? 'bg-white/70 border border-indigo-200 shadow-sm'
                  : 'hover:bg-white/40 border border-transparent'
              }`}
              onClick={() => {
                onSelectConversation(conv.id);
                onClose?.();
              }}
              whileHover={{ x: 4 }}
              whileTap={{ scale: 0.98 }}
              layout
            >
              <MessageSquare size={16} className="text-navi-500 shrink-0" />
              <span className="text-sm truncate flex-1 text-left text-navi-700">{conv.title}</span>
              {activeConversation === conv.id && (
                <motion.div
                  layoutId="activeIndicator"
                  className="w-1.5 h-1.5 rounded-full bg-indigo-500"
                />
              )}
              <ChevronRight size={14} className="text-navi-400" />
            </motion.button>
          ))}
        </div>

        {/* Footer */}
        <div className="mt-4 pt-4 border-t border-navi-200">
          <div className="flex items-center gap-3 px-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-400 to-purple-400 flex items-center justify-center text-sm font-bold text-white shadow-md">
              U
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-navi-700">User</p>
              <p className="text-xs text-navi-500">Free Plan</p>
            </div>
          </div>
        </div>
      </div>
    </motion.aside>
  );
};

export default Sidebar;

