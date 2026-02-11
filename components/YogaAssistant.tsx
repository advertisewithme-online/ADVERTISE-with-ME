
import React, { useState, useRef, useEffect } from 'react';
import { Send, Sparkles, MessageSquare, User } from 'lucide-react';
import { getYogaGuidance } from '../services/geminiService';
import { Message } from '../types';

const YogaAssistant: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: 'Namaste. I am PranaAI, your spiritual flow assistant. How are you feeling today, and how can I help guide your practice?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setIsLoading(true);

    const aiResponse = await getYogaGuidance(userMsg);
    setMessages(prev => [...prev, { role: 'assistant', content: aiResponse }]);
    setIsLoading(false);
  };

  return (
    <section id="ai-guide" className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-sage/10 text-sage text-sm font-medium mb-4">
            <Sparkles className="h-4 w-4" />
            <span>AI-Powered Guidance</span>
          </div>
          <h2 className="text-4xl font-bold serif mb-4">Your Spiritual Flow Assistant</h2>
          <p className="text-gray-600">Ask for a personalized sequence, meditation tips, or philosophical insights.</p>
        </div>

        <div className="bg-zen rounded-3xl shadow-xl overflow-hidden border border-gray-100 flex flex-col h-[500px]">
          {/* Chat Window */}
          <div 
            ref={scrollRef}
            className="flex-1 overflow-y-auto p-6 space-y-4"
          >
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`flex max-w-[80%] items-start space-x-3 ${msg.role === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${msg.role === 'user' ? 'bg-sage text-white' : 'bg-white text-sage border border-sage/20'}`}>
                    {msg.role === 'user' ? <User className="h-4 w-4" /> : <MessageSquare className="h-4 w-4" />}
                  </div>
                  <div className={`p-4 rounded-2xl text-sm leading-relaxed ${msg.role === 'user' ? 'bg-sage text-white rounded-tr-none' : 'bg-white text-gray-800 shadow-sm border border-gray-100 rounded-tl-none'}`}>
                    {msg.content}
                  </div>
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="flex max-w-[80%] items-start space-x-3">
                  <div className="w-8 h-8 rounded-full bg-white text-sage border border-sage/20 flex items-center justify-center">
                    <MessageSquare className="h-4 w-4" />
                  </div>
                  <div className="p-4 rounded-2xl bg-white text-gray-500 shadow-sm border border-gray-100 animate-pulse">
                    The guru is reflecting...
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Input Area */}
          <div className="p-4 bg-white border-t border-gray-100">
            <div className="relative">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="How are you feeling today?"
                className="w-full pl-4 pr-12 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-sage focus:border-transparent transition-all"
              />
              <button
                onClick={handleSend}
                disabled={isLoading || !input.trim()}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-sage hover:bg-sage/10 rounded-lg transition-colors disabled:opacity-50"
              >
                <Send className="h-5 w-5" />
              </button>
            </div>
            <p className="mt-2 text-[10px] text-center text-gray-400">
              PranaAI is here to assist but does not provide medical advice.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default YogaAssistant;
