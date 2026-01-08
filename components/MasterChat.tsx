import React, { useState, useRef, useEffect } from 'react';
import { Send, User, Bot, ExternalLink, Loader2 } from 'lucide-react';
import { chatWithMaster } from '../services/geminiService';
import { ChatMessage } from '../types';
import ReactMarkdown from 'react-markdown';

const MasterChat: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: '0', role: 'model', text: 'Parla, Recluta. Il Comandante Leonida ti ascolta. Quale ostacolo dobbiamo abbattere oggi?' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => bottomRef.current?.scrollIntoView({ behavior: 'smooth' });

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMsg: ChatMessage = { id: Date.now().toString(), role: 'user', text: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const history = messages.slice(-10).map(m => m.text);
      const response = await chatWithMaster(history, userMsg.text);
      
      const botMsg: ChatMessage = { 
        id: (Date.now() + 1).toString(), 
        role: 'model', 
        text: response.message,
        resources: response.resourceLinks
      };
      setMessages(prev => [...prev, botMsg]);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-140px)] md:h-[calc(100vh-80px)]">
      <header className="mb-4 border-l-4 border-red-600 pl-4">
        <h2 className="text-3xl font-serif text-slate-100">Oracolo</h2>
        <p className="text-slate-400 text-sm">Chiedi consiglio strategico. Non mostrare debolezza.</p>
      </header>

      <div className="flex-1 overflow-y-auto space-y-6 pr-2 mb-4">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
            <div className={`w-10 h-10 flex items-center justify-center flex-shrink-0 border ${
              msg.role === 'model' ? 'bg-red-900/20 border-red-900 text-red-500' : 'bg-slate-800 border-slate-700 text-slate-400'
            }`}>
              {msg.role === 'model' ? <Bot size={20} /> : <User size={20} />}
            </div>
            
            <div className={`max-w-[85%] p-4 rounded-sm ${
              msg.role === 'model' 
                ? 'bg-slate-900 border border-slate-800 text-slate-200 shadow-lg' 
                : 'bg-blue-900/20 border border-blue-900/50 text-slate-100'
            }`}>
              <div className="prose prose-invert prose-sm">
                <ReactMarkdown>{msg.text}</ReactMarkdown>
              </div>

              {msg.resources && msg.resources.length > 0 && (
                <div className="mt-4 pt-3 border-t border-slate-800">
                    <p className="text-[10px] uppercase text-slate-500 font-bold mb-2 tracking-widest">Fonti di Intelligence</p>
                    <div className="flex flex-col gap-2">
                        {msg.resources.map((res, idx) => (
                            <a 
                                key={idx} 
                                href={res.uri} 
                                target="_blank" 
                                rel="noreferrer"
                                className="flex items-center gap-2 text-xs text-red-400 hover:text-red-300 truncate"
                            >
                                <ExternalLink size={12} />
                                <span className="truncate">{res.title}</span>
                            </a>
                        ))}
                    </div>
                </div>
              )}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex gap-4">
             <div className="w-10 h-10 bg-red-900/20 border border-red-900 text-red-500 flex items-center justify-center">
                <Bot size={20} />
             </div>
             <div className="bg-slate-900 border border-slate-800 p-4 flex items-center gap-2 text-slate-400 text-sm">
                <Loader2 className="animate-spin" size={16} /> Analisi tattica in corso...
             </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      <div className="relative">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          placeholder="Rapporto situazione..."
          className="w-full bg-slate-950 border border-slate-800 rounded-sm py-4 pl-4 pr-14 text-slate-200 focus:outline-none focus:border-red-600/50 transition-colors font-mono text-sm"
        />
        <button 
          onClick={handleSend}
          disabled={loading || !input.trim()}
          className="absolute right-2 top-2 p-2 bg-red-700 hover:bg-red-600 text-white rounded-sm transition-colors disabled:opacity-50"
        >
          <Send size={20} />
        </button>
      </div>
    </div>
  );
};

export default MasterChat;