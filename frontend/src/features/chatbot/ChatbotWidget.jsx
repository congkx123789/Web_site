import React, { useState, useRef, useEffect } from 'react';
import { 
  MessageSquare, Send, X, Mic, Sparkles, 
  Bot, User, Minimize2, Maximize2 
} from 'lucide-react';
import { chatbotService } from '../../services/api';
import { motion, AnimatePresence } from 'framer-motion';

const ChatbotWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    { role: 'assistant', content: 'Chào bạn! Tôi là trợ lý dữ liệu của ClassicModels. Tôi có thể giúp bạn truy vấn doanh số, khách hàng hoặc sản phẩm. Bạn muốn biết gì?' }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setIsTyping(true);

    try {
      const res = await chatbotService.query(userMsg);
      setMessages(prev => [...prev, { role: 'assistant', content: res.data.response }]);
    } catch (err) {
      setMessages(prev => [...prev, { role: 'assistant', content: "Có lỗi xảy ra khi kết nối với AI. Vui lòng thử lại sau." }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <>
      {/* Floating Action Button */}
      <button 
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-8 right-8 w-16 h-16 bg-indigo-600 rounded-full shadow-2xl shadow-indigo-500/40 flex items-center justify-center text-white hover:scale-110 active:scale-95 transition-all z-50 group ${isOpen ? 'scale-0 opacity-0' : 'scale-100 opacity-100'}`}
      >
        <div className="absolute inset-0 rounded-full animate-ping bg-indigo-400/20"></div>
        <MessageSquare size={28} />
        <span className="absolute -top-12 right-0 bg-slate-900 border border-white/10 px-3 py-1 rounded-lg text-[10px] font-bold opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-xl">
          Talk to AI Assistant
        </span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: 100, scale: 0.9, x: 20 }}
            animate={{ opacity: 1, y: 0, scale: 1, x: 0 }}
            exit={{ opacity: 0, y: 100, scale: 0.9, x: 20 }}
            className="fixed bottom-8 right-8 w-[400px] h-[600px] glass-card z-50 flex flex-col overflow-hidden ring-1 ring-white/10"
          >
            {/* Header */}
            <div className="p-4 bg-gradient-to-r from-indigo-600 to-violet-600 flex items-center justify-between shadow-lg">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center">
                    <Bot className="text-white" size={24} />
                  </div>
                  <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-emerald-500 border-2 border-indigo-600 rounded-full"></div>
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white leading-tight">Data Assistant AI</h4>
                  <p className="text-[10px] text-white/70 font-medium italic">Powered by Gemini 1.5</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button className="p-1.5 hover:bg-white/10 rounded-lg transition-colors text-white/80"><Minimize2 size={16} /></button>
                <button onClick={() => setIsOpen(false)} className="p-1.5 hover:bg-white/10 rounded-lg transition-colors text-white/80"><X size={16} /></button>
              </div>
            </div>

            {/* Chat Body */}
            <div 
              ref={scrollRef}
              className="flex-1 overflow-y-auto p-4 space-y-4 scroll-smooth bg-slate-950/30"
            >
               {messages.map((msg, i) => (
                 <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                   <div className={`max-w-[85%] p-3 rounded-2xl text-sm ${
                     msg.role === 'user' 
                       ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/10 rounded-tr-none' 
                       : 'glass text-slate-200 border-white/5 rounded-tl-none'
                   }`}>
                     <div className="flex items-start gap-2">
                       {msg.role === 'assistant' && <Sparkles size={14} className="text-indigo-400 mt-0.5 flex-shrink-0" />}
                       <p className="whitespace-pre-wrap leading-relaxed">{msg.content}</p>
                     </div>
                     <span className="text-[9px] mt-2 block opacity-40 text-right">
                       {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                     </span>
                   </div>
                 </div>
               ))}
               
               {isTyping && (
                 <div className="flex justify-start">
                    <div className="glass p-3 rounded-2xl rounded-tl-none flex gap-1 items-center justify-center w-12 h-10">
                      <div className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                      <div className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                      <div className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce"></div>
                    </div>
                 </div>
               )}
            </div>

            {/* Input Area */}
            <div className="p-4 bg-slate-900 shadow-[0_-4px_12px_rgba(0,0,0,0.1)]">
              <div className="relative">
                <input 
                  type="text" 
                  placeholder="Ask about sales, customers..."
                  className="w-full bg-slate-800 border border-white/10 rounded-xl py-3 pl-4 pr-24 text-sm focus:outline-none focus:border-indigo-500 transition-all shadow-inner placeholder:text-slate-600"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                />
                <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1">
                   <button className="p-1.5 text-slate-500 hover:text-indigo-400 transition-colors"><Mic size={18} /></button>
                   <button 
                     onClick={handleSend}
                     className="p-1.5 bg-indigo-600 text-white rounded-lg shadow-lg hover:bg-indigo-700 active:scale-90 transition-all"
                   >
                     <Send size={16} />
                   </button>
                </div>
              </div>
              <p className="text-[9px] text-slate-600 text-center mt-3 uppercase tracking-tighter font-bold">
                AI may generate inaccurate info. Check sensitive data.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default ChatbotWidget;
