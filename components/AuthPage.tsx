
import React, { useState } from 'react';
import { Flame, Lock, User as UserIcon, ArrowRight, Loader2 } from 'lucide-react';
import { APP_NAME } from '../constants';
import { User } from '../types';

interface AuthPageProps {
  onLogin: (user: User) => void;
}

const AuthPage: React.FC<AuthPageProps> = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (username.length < 3) {
      setError('Username must be at least 3 characters.');
      return;
    }

    setIsLoading(true);

    // Simulate auth delay
    setTimeout(() => {
      const users = JSON.parse(localStorage.getItem('vent_mail_users_db') || '{}');
      
      if (isLogin) {
        if (!users[username] || users[username].password !== password) {
          setError('Invalid username or credentials.');
          setIsLoading(false);
          return;
        }
      } else {
        if (users[username]) {
          setError('Username already taken.');
          setIsLoading(false);
          return;
        }
        users[username] = { password };
        localStorage.setItem('vent_mail_users_db', JSON.stringify(users));
      }

      const user: User = {
        username,
        lastLogin: Date.now()
      };
      
      onLogin(user);
      setIsLoading(false);
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-6 selection:bg-red-900/50">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/dark-matter.png')] opacity-10 pointer-events-none" />
      
      <div className="w-full max-w-md relative">
        <div className="text-center mb-10">
          <div className="inline-flex p-3 bg-red-900/20 rounded-2xl mb-4 border border-red-900/30">
            <Flame className="w-10 h-10 text-red-500 animate-pulse" />
          </div>
          <h1 className="text-3xl font-bold text-white tracking-tighter uppercase mb-2 font-typewriter">{APP_NAME}</h1>
          <p className="text-gray-500 text-sm">Seal your grievances behind the void's gate.</p>
        </div>

        <div className="bg-[#0f0f0f] border border-gray-800 rounded-2xl p-8 shadow-2xl shadow-red-900/10">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase text-gray-500 tracking-widest flex items-center gap-2">
                <UserIcon className="w-3 h-3" /> Anonymous Alias
              </label>
              <input 
                type="text" 
                value={username}
                onChange={(e) => setUsername(e.target.value.toLowerCase())}
                placeholder="Enter your alias..."
                className="w-full bg-black border border-gray-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-red-600/50 transition-all"
                required
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold uppercase text-gray-500 tracking-widest flex items-center gap-2">
                <Lock className="w-3 h-3" /> Secret Key
              </label>
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-black border border-gray-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-red-600/50 transition-all"
                required
              />
            </div>

            {error && (
              <div className="text-red-500 text-xs bg-red-900/10 border border-red-900/20 p-3 rounded-lg animate-shake">
                {error}
              </div>
            )}

            <button 
              type="submit"
              disabled={isLoading}
              className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-4 rounded-xl transition-all shadow-lg shadow-red-900/20 flex items-center justify-center gap-2 group disabled:opacity-50"
            >
              {isLoading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <>
                  {isLogin ? 'Access the Void' : 'Create Your Vault'}
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-gray-900 text-center">
            <button 
              onClick={() => setIsLogin(!isLogin)}
              className="text-gray-500 hover:text-red-400 text-sm transition-colors"
            >
              {isLogin ? "Don't have a vault? Create one" : "Already have a vault? Sign in"}
            </button>
          </div>
        </div>
        
        <p className="mt-8 text-center text-gray-700 text-[10px] uppercase tracking-[0.2em]">
          Your data is stored locally in your browser's persistent memory.
        </p>
      </div>
    </div>
  );
};

export default AuthPage;
