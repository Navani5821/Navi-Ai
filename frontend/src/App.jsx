import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Sparkles } from 'lucide-react';
import Sidebar from './components/Sidebar';
import ChatWindow from './components/ChatWindow';
import BackgroundEffect from './components/BackgroundEffect';
import HeroScene from './components/HeroScene';

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [conversations, setConversations] = useState([
    { id: 1, title: 'New Conversation', messages: [] }
  ]);
  const [activeConversation, setActiveConversation] = useState(1);

  const handleNewConversation = () => {
    const newId = conversations.length + 1;
    const newConversation = { 
      id: newId, 
      title: `Conversation ${newId}`, 
      messages: [] 
    };
    setConversations([...conversations, newConversation]);
    setActiveConversation(newId);
    setSidebarOpen(false);
  };

  const updateConversationMessages = (id, messages) => {
    setConversations(prev => 
      prev.map(conv => 
        conv.id === id ? { ...conv, messages } : conv
      )
    );
  };

  const activeConv = conversations.find(c => c.id === activeConversation);

  return (
    <div className="flex h-screen w-full overflow-hidden bg-gradient-to-br from-navi-50 via-white to-navi-100 relative">
      {/* Background Effects */}
      <BackgroundEffect />
      <HeroScene />

      {/* Sidebar Toggle - Always visible */}
      <motion.button
        className="fixed top-4 left-4 z-50 p-2.5 glass-strong rounded-xl shadow-lg hover:shadow-xl transition-shadow"
        onClick={() => setSidebarOpen(!sidebarOpen)}
        whileTap={{ scale: 0.9 }}
        whileHover={{ scale: 1.05 }}
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.3 }}
      >
        <AnimatePresence mode="wait">
          {sidebarOpen ? (
            <motion.div key="close" initial={{ rotate: -90 }} animate={{ rotate: 0 }} exit={{ rotate: 90 }}>
              <X size={20} className="text-navi-700" />
            </motion.div>
          ) : (
            <motion.div key="menu" initial={{ rotate: 90 }} animate={{ rotate: 0 }} exit={{ rotate: -90 }}>
              <Menu size={20} className="text-navi-700" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>

      {/* Sidebar */}
      <AnimatePresence mode="wait">
        {sidebarOpen && (
          <Sidebar
            conversations={conversations}
            activeConversation={activeConversation}
            onSelectConversation={(id) => {
              setActiveConversation(id);
              setSidebarOpen(false);
            }}
            onNewConversation={handleNewConversation}
            onClose={() => setSidebarOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Main Chat Area */}
      <main className="flex-1 flex flex-col h-full relative">
        {/* Header */}
        <motion.header 
          className="flex items-center justify-center p-4 glass border-b border-white/40"
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center gap-2">
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            >
              <Sparkles className="w-6 h-6 text-indigo-500" />
            </motion.div>
            <h1 className="text-xl font-bold text-navi-800 text-glow">Navi AI</h1>
          </div>
        </motion.header>

        {/* Chat Window */}
        <ChatWindow 
          conversation={activeConv}
          onUpdateMessages={updateConversationMessages}
        />
      </main>
    </div>
  );
}

export default App;

