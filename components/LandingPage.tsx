
import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { 
  Flame, 
  ArrowRight, 
  ShieldCheck, 
  Mail, 
  Trash2, 
  MessageSquare,
  ChevronDown,
  Coffee,
  HeartCrack,
  Car,
  Zap,
  Ghost
} from 'lucide-react';
import { User } from '../types';

interface LandingPageProps {
  currentUser: User | null;
}

const LandingPage: React.FC<LandingPageProps> = ({ currentUser }) => {
  const [activeTab, setActiveTab] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const targets = [
    { 
      title: "Work Stress", 
      icon: <Coffee className="w-5 h-5" />, 
      desc: "For meetings that should have been emails and bosses who don't listen.",
      example: "I've spent 4 hours on a slide deck that no one will even look at. I'm so done."
    },
    { 
      title: "Daily Frustrations", 
      icon: <Zap className="w-5 h-5" />, 
      desc: "For slow internet, broken apps, and the microwave that won't stop beeping.",
      example: "The internet went out for 5 minutes during my final meeting. I almost threw my router."
    },
    { 
      title: "People & Traffic", 
      icon: <Car className="w-5 h-5" />, 
      desc: "For people who don't use blinkers and anyone who talks too loud on the train.",
      example: "To the person who took the last spot while I was waiting: Why are you like this?"
    },
    { 
      title: "Personal Grief", 
      icon: <HeartCrack className="w-5 h-5" />, 
      desc: "For the things you want to say to an ex but know you shouldn't send.",
      example: "I saw you liked their post. It doesn't matter, but it still stings. I'm over it (mostly)."
    }
  ];

  return (
    <div ref={containerRef} className="h-full overflow-y-auto custom-scrollbar bg-[#050505] text-white selection:bg-red-600/40 selection:text-white relative font-sans">
      
      {/* Background Atmosphere */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-[60vh] bg-gradient-to-b from-red-900/10 via-black to-black" />
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-red-600/5 blur-[120px] rounded-full animate-pulse" />
      </div>

      <div className="relative z-10">
        
        {/* HERO SECTION */}
        <section className="min-h-screen flex flex-col items-center justify-center px-6 text-center max-w-5xl mx-auto">
          <div className={`transition-all duration-1000 delay-100 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            <div className="mb-8 inline-flex items-center gap-3 px-4 py-1.5 bg-white/5 border border-white/10 rounded-full backdrop-blur-md">
              <Flame className="w-4 h-4 text-red-500" />
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-gray-400">Your Private Burn Book</span>
            </div>
          </div>

          <div className={`transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <h1 className="text-5xl md:text-8xl font-black leading-[1.1] tracking-tighter mb-8 uppercase italic">
              PURGE THE AUDACITY.<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-red-600 to-red-900">BURN THE EVIDENCE.</span>
            </h1>
          </div>

          <p className={`text-lg md:text-xl text-gray-400 mb-12 max-w-2xl leading-relaxed transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            Vent Mail is a safe, anonymous space to release your daily stress. Write a letter to the person or thing bothering you. Get validation from the void, then watch it all burn away.
          </p>

          <div className={`flex flex-col sm:flex-row items-center gap-6 transition-all duration-1000 delay-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <Link 
              to={currentUser ? "/compose" : "/auth"} 
              className="group relative px-12 py-5 bg-red-600 text-white rounded-2xl overflow-hidden transition-all hover:scale-105 active:scale-95 shadow-2xl shadow-red-900/20"
            >
              <span className="relative z-10 flex items-center gap-3 text-sm font-bold uppercase tracking-widest">
                Start Venting <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>
            <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-gray-600">
              <ShieldCheck className="w-4 h-4 text-red-600" /> No accounts needed. 100% Private.
            </div>
          </div>

          <div className="animate-bounce mt-24 opacity-20">
            <ChevronDown className="w-6 h-6 mx-auto" />
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section className="py-32 px-6 max-w-6xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-xs font-black uppercase tracking-[0.4em] text-red-600 mb-4">The Process</h2>
            <h3 className="text-4xl md:text-5xl font-black tracking-tight uppercase italic">Three steps to relief.</h3>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            {[
              { 
                step: "01",
                title: "Write It Down", 
                desc: "Pick who you're mad at—a bad boss, an ex, or just a slow computer—and write exactly what you're thinking.", 
                icon: <Mail className="w-8 h-8" />
              },
              { 
                step: "02",
                title: "Feel Heard", 
                desc: "Our AI (The Void) reads your vent and agrees with you. No advice, no judgment, just someone on your side.", 
                icon: <MessageSquare className="w-8 h-8" />
              },
              { 
                step: "03",
                title: "Burn Evidence", 
                desc: "Once you're done, hit the 'Incinerate' button. Watch your stress turn into digital ash. It's gone forever.", 
                icon: <Trash2 className="w-8 h-8" />
              }
            ].map((item, i) => (
              <div key={i} className="relative p-10 bg-white/[0.02] border border-white/5 rounded-[32px] hover:border-red-600/20 transition-all duration-500 group">
                <div className="absolute top-8 right-10 text-gray-800 text-4xl font-black italic opacity-20 group-hover:opacity-40 transition-opacity">{item.step}</div>
                <div className="mb-8 w-16 h-16 bg-zinc-900 border border-white/5 rounded-2xl flex items-center justify-center text-red-500 group-hover:bg-red-600 group-hover:text-white transition-all">
                  {item.icon}
                </div>
                <h4 className="text-2xl font-black mb-4 uppercase italic tracking-tight">{item.title}</h4>
                <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CHOOSE YOUR INBOX */}
        <section className="py-32 px-6 bg-white/[0.01] border-y border-white/5">
          <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
            <div>
              <h2 className="text-xs font-black uppercase tracking-[0.4em] text-red-600 mb-4">Choose Your Inbox</h2>
              <h3 className="text-5xl md:text-6xl font-black tracking-tighter uppercase italic mb-8">Who are you<br />mad at today?</h3>
              <p className="text-gray-500 text-lg mb-12 leading-relaxed">
                We've created special inboxes for the most common daily headaches. Each one is designed to handle your specific kind of stress.
              </p>
              
              <div className="space-y-4">
                {targets.map((t, i) => (
                  <button 
                    key={i}
                    onMouseEnter={() => setActiveTab(i)}
                    className={`w-full flex items-center p-6 rounded-2xl border transition-all duration-500 text-left ${activeTab === i ? 'bg-white/5 border-red-600/40 translate-x-2' : 'bg-transparent border-white/5 opacity-50 hover:opacity-100'}`}
                  >
                    <div className={`p-3 rounded-xl mr-5 transition-all ${activeTab === i ? 'bg-red-600 text-white' : 'bg-zinc-900 text-gray-500'}`}>
                      {t.icon}
                    </div>
                    <div>
                      <h4 className="font-black uppercase italic text-lg">{t.title}</h4>
                      <p className="text-xs text-gray-600 mt-0.5">{t.desc}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="absolute inset-0 bg-red-600/5 blur-[100px] rounded-full" />
              <div className="relative bg-black border border-white/10 rounded-[40px] p-10 shadow-2xl overflow-hidden min-h-[400px] flex flex-col justify-center">
                <div className="absolute top-6 left-8 flex gap-2">
                  <div className="w-2 h-2 rounded-full bg-red-600" />
                  <div className="w-2 h-2 rounded-full bg-zinc-800" />
                </div>
                <div className="font-typewriter text-xl md:text-2xl text-gray-400 italic leading-snug animate-in fade-in slide-in-from-right-8 duration-700" key={activeTab}>
                  "{targets[activeTab].example}"
                </div>
                <div className="mt-12 pt-8 border-t border-white/5 flex items-center justify-between">
                   <div className="flex items-center gap-2 text-[10px] font-bold text-gray-600 uppercase tracking-widest">
                     <Ghost className="w-3 h-3" /> Anonymous Void Echo
                   </div>
                   <div className="text-red-500 text-[10px] font-bold uppercase tracking-widest">Live Preview</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* PRIVACY SECTION */}
        <section className="py-32 px-6 max-w-4xl mx-auto text-center">
          <div className="mb-10 w-20 h-20 bg-zinc-900/50 border border-white/5 rounded-full flex items-center justify-center mx-auto">
             <ShieldCheck className="w-10 h-10 text-red-600" />
          </div>
          <h3 className="text-3xl md:text-4xl font-black uppercase italic tracking-tighter mb-6">Your secrets are safe with us.</h3>
          <p className="text-gray-400 text-lg leading-relaxed mb-10">
            We don't have databases. We don't save your emails. Your vents are stored only in your own browser's temporary memory. When you delete them, they are gone from the universe. No accounts, no tracking, just relief.
          </p>
          <div className="flex flex-wrap justify-center gap-8 text-[10px] font-black text-gray-700 uppercase tracking-[0.3em]">
            <span>✓ No Database</span>
            <span>✓ No Logs</span>
            <span>✓ No Judgment</span>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="py-40 px-6 text-center relative overflow-hidden">
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-red-600/10 blur-[150px] rounded-t-full" />
          <div className="max-w-4xl mx-auto relative z-10">
            <h2 className="text-6xl md:text-8xl font-black mb-12 uppercase italic leading-[0.9] tracking-tighter">
              READY TO<br /><span className="text-gray-800">UNLOAD?</span>
            </h2>
            <Link 
              to={currentUser ? "/compose" : "/auth"} 
              className="group relative inline-flex px-16 py-6 bg-white text-black font-black uppercase text-sm tracking-[0.3em] rounded-full hover:bg-red-600 hover:text-white transition-all shadow-2xl hover:scale-110 active:scale-95"
            >
              Open Your Vault
              <div className="absolute -inset-2 bg-white/20 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
            </Link>
          </div>
        </section>

        <footer className="py-20 border-t border-white/5 bg-black text-center relative z-10">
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
          </div>
        </footer>

      </div>
    </div>
  );
};

export default LandingPage;
