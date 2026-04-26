import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Zap, Code, Bug, Smile } from 'lucide-react';
import MessageBubble from './MessageBubble';
import TypingIndicator from './TypingIndicator';
import InputArea from './InputArea';

const ChatWindow = ({ conversation, onUpdateMessages }) => {
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);
  const messages = conversation?.messages || [];

  // Auto-scroll to bottom
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = async (content) => {
    const userMessage = { role: 'user', content };
    const updatedMessages = [...messages, userMessage];
    onUpdateMessages(conversation.id, updatedMessages);
    
    setIsTyping(true);

    try {
      const response = await fetch('http://localhost:8000/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: updatedMessages.map(m => ({ role: m.role, content: m.content })),
          model: 'grok-beta',
          stream: false
        })
      });

      if (!response.ok) {
        throw new Error('Failed to get response');
      }

      const data = await response.json();
      const assistantContent = data.choices?.[0]?.message?.content || 'Sorry, I could not process that.';
      
      const assistantMessage = { role: 'assistant', content: assistantContent };
      onUpdateMessages(conversation.id, [...updatedMessages, assistantMessage]);
    } catch (error) {
      console.error('Error:', error);
      const errorMessage = { 
        role: 'assistant', 
        content: 'Sorry, there was an error connecting to Navi AI. Please check your API key and try again.' 
      };
      onUpdateMessages(conversation.id, [...updatedMessages, errorMessage]);
    } finally {
      setIsTyping(false);
    }
  };

  const suggestions = [
    { text: "Explain quantum computing", icon: Zap },
    { text: "Write a Python function", icon: Code },
    { text: "Help me debug my code", icon: Bug },
    { text: "Tell me a joke", icon: Smile }
  ];

  return (
    <div className="flex flex-col h-full relative">
      {/* Messages Area */}
      <div className={`flex-1 overflow-y-auto scrollbar-thin p-4 lg:p-8 ${messages.length === 0 ? 'flex items-center justify-center' : ''}`}>
        {messages.length === 0 ? (
          <motion.div 
            className="flex flex-col items-center justify-center text-center w-full max-w-2xl mx-auto"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
          >
            {/* Centered Input for empty state */}
            <motion.div
              className="w-20 h-20 rounded-3xl glass-strong flex items-center justify-center mb-8 shadow-lg"
              animate={{ 
                rotate: [0, 5, -5, 0],
                scale: [1, 1.05, 1]
              }}
              transition={{ 
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              <Sparkles size={36} className="text-indigo-500" />
            </motion.div>
            
            <motion.h2 
              className="text-3xl font-bold mb-3 text-navi-800"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              Welcome to <span className="text-indigo-600">Navi AI</span>
            </motion.h2>
            
            <motion.p 
              className="text-navi-500 max-w-md mb-8"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              Start a conversation with Navi AI. Ask anything from coding help to creative writing.
            </motion.p>
            
            {/* Centered Input */}
            <motion.div 
              className="w-full max-w-2xl mb-10"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <InputArea onSend={handleSend} disabled={isTyping} isCentered />
            </motion.div>
            
            {/* Suggestion Chips */}
            <div className="flex flex-wrap gap-3 justify-center">
              {suggestions.map((suggestion, i) => (
                <motion.button
                  key={suggestion.text}
                  className="flex items-center gap-2 px-4 py-2.5 glass rounded-full text-sm text-navi-700 hover:bg-white/60 hover:shadow-md transition-all border border-white/40"
                  onClick={() => handleSend(suggestion.text)}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 + i * 0.1 }}
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <suggestion.icon size={14} className="text-indigo-500" />
                  {suggestion.text}
                </motion.button>
              ))}
            </div>
          </motion.div>
        ) : (
          <div className="space-y-6 max-w-4xl mx-auto">
            <AnimatePresence mode="popLayout">
              {messages.map((message, index) => (
                <MessageBubble 
                  key={index} 
                  message={message} 
                  index={index}
                />
              ))}
            </AnimatePresence>
            
            <AnimatePresence>
              {isTyping && <TypingIndicator />}
            </AnimatePresence>
            
            <div ref={messagesEndRef} />
          </div>
        )}
      </div>

      {/* Input Area - Bottom when messages exist */}
      {messages.length > 0 && (
        <motion.div 
          className="p-4 lg:p-6"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: "spring", damping: 20 }}
        >
          <InputArea onSend={handleSend} disabled={isTyping} />
        </motion.div>
      )}
    </div>
  );
};

export default ChatWindow;

