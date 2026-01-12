
import React, { useState, useEffect, useMemo } from 'react';
import { HashRouter, Routes, Route, Link, useLocation, Navigate } from 'react-router-dom';
import { Flame, PenTool, ShieldAlert, Ghost, LogOut, Info, ShieldCheck } from 'lucide-react';
import Sidebar from './components/Sidebar';
import LetterList from './components/LetterList';
import LetterView from './components/LetterView';
import ComposeLetter from './components/ComposeLetter';
import LandingPage from './components/LandingPage';
import AuthPage from './components/AuthPage';
import { Letter, User, Message } from './types';
import { APP_NAME } from './constants';

const Navbar: React.FC<{ currentUser: User | null; onLogout: () => void }> = ({ currentUser, onLogout }) => {
  return (
    <nav className="h-20 flex items-center justify-between px-8 border-b border-white/5 bg-black/60 backdrop-blur-2xl sticky top-0 z-50">
      <div className="flex items-center gap-3">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="p-2 bg-red-600/10 rounded-xl group-hover:bg-red-600 group-hover:rotate-12 transition-all duration-300">
            <Flame className="w-6 h-6 text-red-600 group-hover:text-white" />
          </div>
          <span className="text-xl font-black tracking-tighter uppercase text-white hidden sm:block italic">Vent Mail</span>
        </Link>
      </div>

      <div className="flex items-center gap-5">
        {currentUser ? (
          <>
            <div className="hidden lg:flex items-center gap-3 px-4 py-1.5 bg-white/5 rounded-full border border-white/5">
              <div className="w-2 h-2 bg-red-600 rounded-full animate-pulse shadow-[0_0_10px_rgba(220,38,38,1)]" />
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">{currentUser.username}</span>
            </div>
            <Link 
              to="/compose" 
              className="flex items-center gap-2 px-6 py-2 bg-red-600 hover:bg-red-700 text-white rounded-xl transition-all text-[10px] font-black uppercase tracking-widest shadow-xl shadow-red-950/40 hover:scale-105 active:scale-95"
            >
              <PenTool className="w-3.5 h-3.5" />
              New Vent
            </Link>
          </>
        ) : (
          <Link 
            to="/auth" 
            className="px-6 py-2 border border-white/10 text-[10px] font-black uppercase tracking-widest text-gray-400 hover:text-white hover:border-red-600 transition-all rounded-xl"
          >
            Access Vault
          </Link>
        )}
      </div>
    </nav>
  );
};

const Footer: React.FC = () => {
  return (
    <footer className="py-20 border-t border-white/5 bg-black text-center relative z-10 shrink-0">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col items-center gap-6 mb-12">
          <div className="flex items-center justify-center gap-3">
            <Flame className="w-6 h-6 text-red-600" />
            <span className="text-xl font-black uppercase tracking-tighter text-white italic">Vent Mail Collective</span>
          </div>
          <p className="text-[10px] text-gray-600 uppercase tracking-[0.5em] font-black max-w-sm leading-relaxed">
            A NO-LOGS, PRIVACY-FIRST THERAPEUTIC TERMINAL FOR THE AUDACITIES OF MODERN LIFE.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-[10px] font-black text-gray-800 uppercase tracking-widest pt-12 border-t border-white/5">
          <div className="flex items-center justify-center gap-3 hover:text-gray-400 transition-colors cursor-default">
            <ShieldCheck className="w-4 h-4 text-red-900/40" /> 
            AES-256 Local Encrypted Vault
          </div>
          <div className="flex items-center justify-center gap-3 hover:text-gray-400 transition-colors cursor-default">
            <Ghost className="w-4 h-4 text-red-900/40" /> 
            Zero Knowledge Architecture
          </div>
          <div className="flex items-center justify-center gap-3">
            © {new Date().getFullYear()} VENT MAIL. EST. 2024.
          </div>
        </div>
      </div>
    </footer>
  );
};

const BurnOverlay: React.FC = () => {
  const embers = useMemo(() => [...Array(60)].map((_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    delay: `${Math.random() * 2}s`,
    duration: `${1.5 + Math.random() * 2}s`,
    size: `${1 + Math.random() * 3}px`,
    opacity: 0.5 + Math.random() * 0.5
  })), []);

  const ash = useMemo(() => [...Array(20)].map((_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    delay: `${Math.random() * 1.5}s`,
    duration: `${3 + Math.random() * 3}s`,
    size: `${4 + Math.random() * 6}px`,
  })), []);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black transition-all duration-700 animate-in fade-in overflow-hidden">
      {/* SVG Heat Haze Filter Definition */}
      <svg className="hidden">
        <filter id="heatHaze">
          <feTurbulence type="turbulence" baseFrequency="0.01 0.05" numOctaves="2" result="turbulence">
            <animate attributeName="baseFrequency" dur="10s" values="0.01 0.05;0.01 0.1;0.01 0.05" repeatCount="indefinite" />
          </feTurbulence>
          <feDisplacementMap in="SourceGraphic" in2="turbulence" scale="20" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>

      {/* Background Atmosphere Layers */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Core Heat Source */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[150%] h-[60%] bg-[radial-gradient(circle_at_bottom,rgba(220,38,38,0.4)_0%,transparent_70%)] blur-3xl animate-pulse" />
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-orange-500 to-transparent blur-sm" />
        
        {/* Glowing Embers */}
        {embers.map(e => (
          <div 
            key={`ember-${e.id}`} 
            className="absolute bg-orange-400 rounded-full animate-rising-ember shadow-[0_0_8px_rgba(251,146,60,0.8)]"
            style={{
              left: e.left,
              bottom: '-20px',
              width: e.size,
              height: e.size,
              opacity: e.opacity,
              animationDelay: e.delay,
              animationDuration: e.duration
            }}
          />
        ))}

        {/* Ash Flakes */}
        {ash.map(a => (
          <div 
            key={`ash-${a.id}`} 
            className="absolute bg-neutral-800 rounded-sm animate-rising-ash"
            style={{
              left: a.left,
              bottom: '-20px',
              width: a.size,
              height: a.size,
              animationDelay: a.delay,
              animationDuration: a.duration
            }}
          />
        ))}

        {/* Initial Ignite Flash */}
        <div className="absolute inset-0 bg-white/20 animate-ignite-flash pointer-events-none" />
      </div>

      {/* Main Content */}
      <div className="relative flex flex-col items-center" style={{ filter: 'url(#heatHaze)' }}>
        <div className="relative mb-12">
          <Flame className="w-40 h-40 text-red-600 animate-flicker-intense drop-shadow-[0_0_30px_rgba(220,38,38,0.6)]" />
          <div className="absolute inset-0 bg-red-600/30 blur-[120px] rounded-full scale-150 animate-pulse" />
        </div>
        
        <div className="text-center space-y-4 crt-flicker">
          <h2 className="font-typewriter text-5xl text-red-500 tracking-tighter animate-char-burn uppercase italic font-black">
            Memory Incinerated
          </h2>
          <div className="h-px w-24 bg-gradient-to-r from-transparent via-red-900 to-transparent mx-auto" />
          <p className="text-gray-700 text-[10px] uppercase tracking-[0.8em] font-black">
            Purged from local disk permanently
          </p>
        </div>
      </div>

      <style>{`
        @keyframes rising-ember {
          0% { transform: translateY(0) scale(1) translateX(0); opacity: 0; }
          10% { opacity: 1; }
          100% { transform: translateY(-110vh) scale(0) translateX(calc(sin(1) * 50px)); opacity: 0; }
        }
        @keyframes rising-ash {
          0% { transform: translateY(0) rotate(0deg) translateX(0); opacity: 0; }
          10% { opacity: 0.6; }
          100% { transform: translateY(-110vh) rotate(720deg) translateX(calc(cos(1) * 80px)); opacity: 0; }
        }
        @keyframes ignite-flash {
          0% { opacity: 0; }
          10% { opacity: 1; background: white; }
          30% { opacity: 0.4; background: red; }
          100% { opacity: 0; }
        }
        @keyframes flicker-intense {
          0%, 100% { transform: scale(1) rotate(0deg); opacity: 1; }
          25% { transform: scale(1.1) rotate(2deg); opacity: 0.8; }
          50% { transform: scale(0.95) rotate(-2deg); opacity: 0.9; }
          75% { transform: scale(1.05) rotate(1deg); opacity: 0.85; }
        }
        @keyframes char-burn {
          0% { color: #ef4444; text-shadow: 0 0 0px transparent; }
          50% { color: #f97316; text-shadow: 0 0 20px rgba(249,115,22,0.5); }
          100% { color: #ef4444; text-shadow: 0 0 0px transparent; }
        }
        .animate-rising-ember { animation: rising-ember linear infinite; }
        .animate-rising-ash { animation: rising-ash ease-in-out infinite; }
        .animate-ignite-flash { animation: ignite-flash 1s forwards; }
        .animate-flicker-intense { animation: flicker-intense 0.15s infinite; }
        .animate-char-burn { animation: char-burn 0.2s infinite; }
      `}</style>
    </div>
  );
};

const AppContent: React.FC<{
  letters: Letter[];
  addLetter: (letter: Letter) => void;
  deleteLetter: (id: string) => void;
  markAsRead: (id: string) => void;
  updateMessages: (id: string, messages: Message[]) => void;
  isBurning: string | null;
  currentUser: User | null;
  onLogout: () => void;
  onLogin: (user: User) => void;
}> = ({ letters, addLetter, deleteLetter, markAsRead, updateMessages, isBurning, currentUser, onLogout, onLogin }) => {
  const location = useLocation();
  const isLanding = location.pathname === '/';
  const isAuth = location.pathname === '/auth';
  const showSidebar = currentUser && !isLanding && !isAuth;

  if (!currentUser && !isLanding && !isAuth) {
    return <Navigate to="/auth" replace />;
  }

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-[#050505] text-gray-200">
      <Navbar currentUser={currentUser} onLogout={onLogout} />
      
      <div className="flex flex-1 overflow-hidden">
        {showSidebar && (
          <Sidebar letters={letters} currentUser={currentUser || undefined} onLogout={onLogout} />
        )}
        
        <main className={`flex-1 flex flex-col min-w-0 bg-[#070707] relative overflow-hidden ${showSidebar ? 'border-l border-white/5 shadow-2xl shadow-black' : ''}`}>
          <div className="flex-1 flex flex-col min-h-0">
            <Routes>
              <Route path="/" element={<LandingPage currentUser={currentUser} />} />
              <Route path="/auth" element={currentUser ? <Navigate to="/inbox" replace /> : <AuthPage onLogin={onLogin} />} />
              <Route path="/inbox" element={<div className="flex-1 overflow-y-auto custom-scrollbar"><LetterList letters={letters} onRead={markAsRead} isBurning={isBurning} /><Footer /></div>} />
              <Route path="/compose" element={<div className="flex-1 overflow-y-auto custom-scrollbar"><ComposeLetter onSend={addLetter} /><Footer /></div>} />
              <Route path="/view/:id" element={<LetterView letters={letters} onDelete={deleteLetter} onRead={markAsRead} onUpdateMessages={updateMessages} isBurning={isBurning} />} />
              <Route path="/category/:target" element={<div className="flex-1 overflow-y-auto custom-scrollbar"><LetterList letters={letters} onRead={markAsRead} isBurning={isBurning} /><Footer /></div>} />
            </Routes>
          </div>

          {isBurning && <BurnOverlay />}
        </main>
      </div>
    </div>
  );
};

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('vent_mail_current_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [letters, setLetters] = useState<Letter[]>([]);
  const [isBurning, setIsBurning] = useState<string | null>(null);

  useEffect(() => {
    if (currentUser) {
      const saved = localStorage.getItem(`vent_mail_letters_${currentUser.username}`);
      setLetters(saved ? JSON.parse(saved) : []);
    } else {
      setLetters([]);
    }
  }, [currentUser]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem(`vent_mail_letters_${currentUser.username}`, JSON.stringify(letters));
    }
  }, [letters, currentUser]);

  const handleLogin = (user: User) => {
    setCurrentUser(user);
    localStorage.setItem('vent_mail_current_user', JSON.stringify(user));
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('vent_mail_current_user');
  };

  const addLetter = (letter: Letter) => {
    setLetters(prev => [letter, ...prev]);
  };

  const updateMessages = (id: string, messages: Message[]) => {
    setLetters(prev => prev.map(l => l.id === id ? { ...l, messages } : l));
  };

  const deleteLetter = (id: string) => {
    setIsBurning(id);
    setTimeout(() => {
      setLetters(prev => prev.filter(l => l.id !== id));
      setIsBurning(null);
    }, 2500); // Increased duration for the new sequence
  };

  const markAsRead = (id: string) => {
    setLetters(prev => prev.map(l => l.id === id ? { ...l, isRead: true } : l));
  };

  return (
    <HashRouter>
      <AppContent 
        letters={letters} 
        addLetter={addLetter} 
        deleteLetter={deleteLetter} 
        markAsRead={markAsRead} 
        updateMessages={updateMessages}
        isBurning={isBurning} 
        currentUser={currentUser}
        onLogin={handleLogin}
        onLogout={handleLogout}
      />
    </HashRouter>
  );
};

export default App;
