
import { useEffect, useState, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Flame, Clock, Send, Loader2, Sparkles, User, MessageSquare } from 'lucide-react';
import { Letter, Message } from '../types';
import { getVoidResponse } from '../services/geminiService';

interface LetterViewProps {
  letters: Letter[];
  onDelete: (id: string) => void;
  onRead: (id: string) => void;
  onUpdateMessages?: (id: string, messages: Message[]) => void;
  isBurning: string | null;
}

const LetterView: React.FC<LetterViewProps> = ({ letters, onDelete, onRead, onUpdateMessages, isBurning }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const letter = letters.find(l => l.id === id);
  const [reply, setReply] = useState('');
  const [isReplying, setIsReplying] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (letter && !letter.isRead) {
      onRead(letter.id);
    }
  }, [letter, onRead]);

  // Smooth scroll to bottom when messages update
  useEffect(() => {
    if (messagesEndRef.current) {
      const scroll = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
      };
      const timeoutId = setTimeout(scroll, 100);
      return () => clearTimeout(timeoutId);
    }
  }, [letter?.messages, isReplying]);

  if (!letter) {
    return (
      <div className="p-12 text-center h-full flex flex-col items-center justify-center">
        <p className="text-gray-600 font-typewriter text-xl italic mb-6">This memory has been purged into ash.</p>
        <button 
          onClick={() => navigate('/inbox')} 
          className="text-xs font-bold uppercase tracking-[0.3em] text-red-500 hover:text-red-400 transition-colors"
        >
          Return to Vault
        </button>
      </div>
    );
  }

  const handleDelete = () => {
    onDelete(letter.id);
    setTimeout(() => navigate('/inbox'), 2000);
  };

  const handleReply = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reply.trim() || isReplying || !onUpdateMessages) return;

    const userMsg: Message = {
      role: 'user',
      content: reply,
      timestamp: Date.now()
    };

    const newHistory = [...letter.messages, userMsg];
    onUpdateMessages(letter.id, newHistory);
    setReply('');
    setIsReplying(true);

    try {
      const response = await getVoidResponse(letter.target, newHistory);
      const voidMsg: Message = {
        role: 'model',
        content: response,
        timestamp: Date.now()
      };
      onUpdateMessages(letter.id, [...newHistory, voidMsg]);
    } catch (err) {
      console.error(err);
    } finally {
      setIsReplying(false);
    }
  };

  const isIncinerating = isBurning === letter.id;

  return (
    <div className={`flex flex-col h-full bg-[#070707] transition-all duration-1000 ${isIncinerating ? 'scale-90 opacity-0 blur-xl grayscale brightness-200' : ''}`}>
      {/* Header - Fixed at top */}
      <header className="px-6 py-4 flex items-center justify-between border-b border-white/5 bg-black/60 backdrop-blur-xl z-20 shrink-0">
        <button 
          onClick={() => navigate(-1)}
          className="p-2 hover:bg-white/5 rounded-full transition-colors text-gray-500 hover:text-white"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-2 px-3 py-1 bg-white/5 rounded-full border border-white/5 text-[10px] font-bold uppercase tracking-widest text-gray-600">
            <Clock className="w-3 h-3" />
            {new Date(letter.timestamp).toLocaleDateString()}
          </div>
          <button 
            onClick={handleDelete}
            className="flex items-center gap-2 px-4 py-2 bg-red-600/10 hover:bg-red-600 text-red-600 hover:text-white border border-red-600/20 hover:border-red-600 rounded-lg transition-all text-xs font-bold uppercase shadow-lg shadow-red-950/20 group"
          >
            <Flame className="w-4 h-4 group-hover:animate-bounce" />
            Incinerate
          </button>
        </div>
      </header>

      {/* Conversation Thread - Scrollable Area */}
      <div ref={scrollContainerRef} className="flex-1 overflow-y-auto p-6 space-y-12 custom-scrollbar relative">
        {/* Subtle background texture */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/dark-matter.png')]"></div>

        <div className="max-w-3xl mx-auto space-y-16 pb-12">
          {/* The Initial Vent */}
          <section className={`space-y-6 transition-all duration-1000 ${isIncinerating ? 'sepia contrast-150' : ''}`}>
            <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.4em] text-gray-700">
              <User className="w-3.5 h-3.5" /> Subject: {letter.target}
            </div>
            <h1 className="text-3xl font-black text-white tracking-tighter leading-none">{letter.subject}</h1>
            <div className="font-typewriter text-xl leading-relaxed text-gray-400 border-l-2 border-red-900/30 pl-8 py-4 bg-white/[0.01] rounded-r-2xl">
              {letter.body}
            </div>
          </section>

          {/* Follow-up Messages */}
          <div className="space-y-10">
            {letter.messages.slice(1).map((msg, idx) => (
              <div 
                key={idx} 
                className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'} gap-3 animate-in fade-in slide-in-from-bottom-6 duration-700`}
                style={{ animationDelay: `${idx * 100}ms` }}
              >
                <div className={`flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest ${msg.role === 'user' ? 'text-gray-700' : 'text-red-900/60'}`}>
                  {msg.role === 'user' ? 'You' : 'The Void Echo'}
                </div>
                <div 
                  className={`max-w-[85%] px-6 py-4 rounded-2xl font-typewriter text-lg leading-relaxed ${
                    msg.role === 'user' 
                      ? 'bg-white/5 border border-white/5 text-gray-300 rounded-tr-none shadow-xl' 
                      : 'bg-red-600/5 border border-red-600/10 text-red-200/80 rounded-tl-none italic'
                  }`}
                >
                  {msg.role === 'model' && <Sparkles className="w-3 h-3 inline-block mr-2 text-red-600 opacity-40" />}
                  {msg.content}
                </div>
              </div>
            ))}
          </div>

          {isReplying && (
            <div className="flex flex-col items-start gap-4">
              <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-red-900/60 animate-pulse">
                <Loader2 className="w-3 h-3 animate-spin" />
                The Void is obsessing over the details...
              </div>
              <div className="flex gap-1 items-center px-4 py-3 bg-red-600/5 rounded-2xl rounded-tl-none border border-red-600/10">
                <div className="w-1.5 h-1.5 bg-red-600/40 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                <div className="w-1.5 h-1.5 bg-red-600/40 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                <div className="w-1.5 h-1.5 bg-red-600/40 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          )}
          <div ref={messagesEndRef} className="h-4" />
        </div>
      </div>

      {/* Talk Back Input - ROCK SOLID FIXED FOOTER */}
      <footer className="shrink-0 p-6 md:p-8 border-t border-white/10 bg-black/90 backdrop-blur-3xl z-30 shadow-[0_-20px_40px_rgba(0,0,0,0.5)]">
        <form onSubmit={handleReply} className="max-w-3xl mx-auto relative group">
          <input 
            type="text" 
            value={reply}
            onChange={(e) => setReply(e.target.value)}
            placeholder="Tell the Void everything..."
            className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 md:px-8 py-4 pr-20 text-white placeholder:text-gray-700 focus:outline-none focus:ring-2 focus:ring-red-600/30 transition-all font-typewriter text-lg shadow-inner"
            disabled={isReplying || isIncinerating}
          />
          <button 
            type="submit"
            disabled={!reply.trim() || isReplying || isIncinerating}
            className="absolute right-2 top-2 bottom-2 px-5 bg-red-600 text-white rounded-xl hover:bg-red-700 disabled:opacity-0 transition-all duration-300 flex items-center justify-center group"
          >
            {isReplying ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            )}
          </button>
        </form>
        <div className="text-center text-[9px] text-gray-800 uppercase tracking-[0.5em] mt-5 flex items-center justify-center gap-3">
          <MessageSquare className="w-3 h-3 opacity-30" /> End-to-end anonymity active
        </div>
      </footer>
    </div>
  );
};

export default LetterView;
