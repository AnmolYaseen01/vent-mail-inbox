
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Send, Loader2, Sparkles, ShieldAlert } from 'lucide-react';
import { TargetType, Letter, Message } from '../types';
import { TARGETS } from '../constants';
import { getVoidResponse } from '../services/geminiService';

interface ComposeLetterProps {
  onSend: (letter: Letter) => void;
}

const ComposeLetter: React.FC<ComposeLetterProps> = ({ onSend }) => {
  const navigate = useNavigate();
  const [target, setTarget] = useState<TargetType>(TargetType.BOSS);
  const [subject, setSubject] = useState('');
  const [body, setBody] = useState('');
  const [isSending, setIsSending] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!body.trim()) return;

    setIsSending(true);
    
    const userVent: Message = {
      role: 'user',
      content: body,
      timestamp: Date.now()
    };

    // Get initial AI validation
    const echo = await getVoidResponse(target, [userVent]);

    const voidReply: Message = {
      role: 'model',
      content: echo,
      timestamp: Date.now() + 1
    };

    const newLetter: Letter = {
      id: Math.random().toString(36).substr(2, 9),
      target,
      subject: subject || 'Unspoken Thoughts',
      body,
      timestamp: Date.now(),
      isRead: false,
      messages: [userVent, voidReply],
      heatLevel: Math.floor(Math.random() * 5) + 5
    };

    onSend(newLetter);
    setTimeout(() => {
      setIsSending(false);
      navigate('/inbox');
    }, 500);
  };

  return (
    <div className="p-8 max-w-3xl mx-auto h-full flex flex-col">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-3xl font-bold text-white font-typewriter tracking-tighter">Draft Your Vent</h2>
        <button 
          onClick={() => navigate('/inbox')}
          className="text-gray-500 hover:text-white transition-colors"
        >
          Discard
        </button>
      </div>

      <form onSubmit={handleSubmit} className="flex-1 flex flex-col gap-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase text-gray-500 tracking-widest">Target</label>
            <select 
              value={target}
              onChange={(e) => setTarget(e.target.value as TargetType)}
              className="w-full bg-gray-900 border border-gray-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-red-600/50 appearance-none"
            >
              {TARGETS.map(t => (
                <option key={t.id} value={t.id}>{t.icon} {t.label}</option>
              ))}
            </select>
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase text-gray-500 tracking-widest">Subject Line</label>
            <input 
              type="text" 
              placeholder="e.g. That meeting..."
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="w-full bg-gray-900 border border-gray-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-red-600/50"
            />
          </div>
        </div>

        <div className="flex-1 flex flex-col space-y-2">
          <label className="text-xs font-bold uppercase text-gray-500 tracking-widest">The Vent</label>
          <textarea 
            placeholder="Go ahead, say it. The void won't tell anyone."
            value={body}
            onChange={(e) => setBody(e.target.value)}
            required
            className="flex-1 w-full bg-gray-900 border border-gray-800 rounded-lg px-4 py-4 text-white focus:outline-none focus:ring-2 focus:ring-red-600/50 resize-none font-typewriter text-lg leading-relaxed placeholder:text-gray-700"
          ></textarea>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-4 py-6 border-t border-gray-800">
          <div className="flex items-center gap-3 text-xs text-gray-600 bg-gray-900/30 px-4 py-2 rounded-full">
            <ShieldAlert className="w-4 h-4 text-red-900/40" />
            <span>Private & Anonymous. Stored locally.</span>
          </div>
          
          <button 
            type="submit"
            disabled={isSending || !body.trim()}
            className="w-full md:w-auto flex items-center justify-center gap-3 px-10 py-4 bg-red-600 hover:bg-red-700 text-white font-bold rounded-lg transition-all shadow-xl shadow-red-950/40 disabled:opacity-50"
          >
            {isSending ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <>
                <Send className="w-5 h-5" />
                <span>Release to The Void</span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default ComposeLetter;
