
import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Ghost, Flame } from 'lucide-react';
import { Letter } from '../types';

interface LetterListProps {
  letters: Letter[];
  onRead: (id: string) => void;
  isBurning: string | null;
}

const LetterList: React.FC<LetterListProps> = ({ letters, onRead, isBurning }) => {
  const { target } = useParams();
  const navigate = useNavigate();

  const filteredLetters = target 
    ? letters.filter(l => l.target === target)
    : letters;

  if (filteredLetters.length === 0) {
    return (
      <div className="h-full flex flex-col items-center justify-center p-12 text-center">
        <div className="w-20 h-20 bg-gray-900/50 rounded-full flex items-center justify-center mb-6 border border-gray-800">
          <Ghost className="w-8 h-8 text-gray-700" />
        </div>
        <h2 className="text-xl font-bold text-gray-400 mb-2 font-typewriter">The Inbox is Quiet</h2>
        <p className="text-gray-600 text-sm max-w-xs mx-auto">Nobody to yell at? No traffic today? The void is ready when you aren't.</p>
        <button 
          onClick={() => navigate('/compose')}
          className="mt-8 px-6 py-2 border border-gray-800 hover:border-red-600 hover:text-red-500 transition-all rounded-lg text-sm font-bold uppercase"
        >
          Vent Now
        </button>
      </div>
    );
  }

  return (
    <div className="divide-y divide-gray-900">
      {filteredLetters.map((letter) => {
        const lastMsg = letter.messages[letter.messages.length - 1];
        return (
          <div 
            key={letter.id}
            onClick={() => {
              onRead(letter.id);
              navigate(`/view/${letter.id}`);
            }}
            className={`group flex items-center p-5 cursor-pointer transition-all hover:bg-white/[0.02] relative overflow-hidden ${isBurning === letter.id ? 'opacity-0 scale-95 translate-y-4 blur-sm duration-1000 transition-all' : ''}`}
          >
            <div className="mr-5 flex flex-col items-center shrink-0">
              {!letter.isRead && <div className="w-2 h-2 bg-red-600 rounded-full mb-2 shadow-[0_0_10px_rgba(220,38,38,0.8)]" />}
              <span className="text-3xl opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-300">
                {letter.target === 'The Boss' ? '👔' : 
                 letter.target === 'The Ex' ? '💔' : 
                 letter.target === 'Monday Mornings' ? '☕' : 
                 letter.target === 'Rush Hour Traffic' ? '🚗' : 
                 letter.target === 'Slow Technology' ? '📶' : '🌑'}
              </span>
            </div>

            <div className="flex-1 min-w-0 pr-12">
              <div className="flex items-baseline justify-between mb-1.5">
                <h3 className={`text-sm truncate uppercase tracking-tight ${!letter.isRead ? 'font-black text-white' : 'font-medium text-gray-500'}`}>
                  {letter.subject || '(No Subject)'}
                </h3>
                <span className="text-[10px] font-bold text-gray-700 uppercase tracking-widest shrink-0">
                  {new Date(letter.timestamp).toLocaleDateString()}
                </span>
              </div>
              <p className="text-xs text-gray-600 truncate font-typewriter italic leading-relaxed">
                {lastMsg.role === 'model' ? <span className="text-red-900/60 mr-2 uppercase not-italic font-sans text-[9px] font-bold">Void:</span> : ''}
                "{lastMsg.content.substring(0, 100)}..."
              </p>
            </div>

            <div className="absolute right-6 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-4 group-hover:translate-x-0">
              <div className="p-2 text-red-900/40 group-hover:text-red-600 transition-colors">
                <Flame className="w-5 h-5" />
              </div>
            </div>
            
            <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-transparent group-hover:bg-red-600/30 transition-colors" />
          </div>
        );
      })}
    </div>
  );
};

export default LetterList;
