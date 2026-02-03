
import React, { useState, useEffect, useCallback } from 'react';
import { getLinkStatus, incrementLinkUsage, getSenderInfo } from '../utils/storage';
import { Heart, RefreshCw } from 'lucide-react';

interface Props {
  id: string;
  question: string;
}

const RecipientView: React.FC<Props> = ({ id, question }) => {
  const [isExpired, setIsExpired] = useState(false);
  const [viewState, setViewState] = useState<'PROPOSAL' | 'TRY_AGAIN' | 'SUCCESS'>('PROPOSAL');

  useEffect(() => {
    const status = getLinkStatus(id);
    if (status.isExpired) {
      setIsExpired(true);
    } else {
      incrementLinkUsage(id);
    }
  }, [id]);

  const sendNotification = useCallback((response: 'YES' | 'NO') => {
    const senderInfo = getSenderInfo(id);
    if (!senderInfo) return;

    const subject = response === 'YES' ? "💖 Love Link Response" : "💔 Love Link Update";
    const body = response === 'YES' 
      ? `Your love said YES!\n\nYour Love Link was opened and answered with a YES by your special someone.`
      : `Your Love Link was opened, but they asked to try again 💔`;

    // Simulated email logic
    console.log(`[SIMULATED NOTIFICATION] To: ${senderInfo.email}\nSubject: ${subject}\nMessage: ${body}`);
    
    // mailto trigger for real-world simulation feedback
    const mailtoUrl = `mailto:${senderInfo.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    // We don't automatically open it to avoid breaking the UI flow, 
    // but the console log serves as the required simulation.
  }, [id]);

  const handleNoClick = useCallback(() => {
    sendNotification('NO');
    setViewState('TRY_AGAIN');
  }, [sendNotification]);

  const handleYesClick = useCallback(() => {
    sendNotification('YES');
    setViewState('SUCCESS');
  }, [sendNotification]);

  if (isExpired) {
    return (
      <div className="max-w-md w-full bg-white/90 backdrop-blur-md p-10 rounded-3xl shadow-2xl border border-rose-100 text-center animate-in fade-in duration-500">
        <h1 className="text-2xl font-bold text-rose-800">
          This link has expired. Try another link 💔
        </h1>
      </div>
    );
  }

  // Happy Mode: Joyful celebration with colorful bouquet
  if (viewState === 'SUCCESS') {
    return (
      <div className="max-w-md w-full bg-gradient-to-br from-white to-rose-50 backdrop-blur-md p-10 rounded-3xl shadow-2xl border-4 border-white text-center animate-in zoom-in duration-700 overflow-hidden relative">
        {/* Floating Heart Background Layer */}
        <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
          {[...Array(12)].map((_, i) => (
            <div 
              key={i} 
              className="absolute animate-bounce" 
              style={{ 
                left: `${Math.random() * 100}%`, 
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 2}s`
              }}
            >
              💖
            </div>
          ))}
        </div>

        <div className="relative z-10">
          <div className="mb-8 flex flex-col items-center">
            {/* Visual Bouquet Composition */}
            <div className="relative w-48 h-48 mb-6 animate-in slide-in-from-bottom-8 duration-1000">
              <span className="absolute text-7xl left-1/2 -translate-x-1/2 bottom-0 z-20">💐</span>
              <span className="absolute text-5xl left-4 top-4 animate-pulse">🌹</span>
              <span className="absolute text-5xl right-4 top-4 animate-pulse [animation-delay:0.3s]">🌸</span>
              <span className="absolute text-4xl left-1/2 -translate-x-1/2 -top-2 animate-pulse [animation-delay:0.6s]">🌺</span>
              <span className="absolute text-5xl left-2 top-16 animate-pulse [animation-delay:0.9s]">🌷</span>
              <span className="absolute text-5xl right-2 top-16 animate-pulse [animation-delay:1.2s]">🌻</span>
            </div>
            
            <h1 className="text-6xl font-romantic text-rose-600 mb-4 drop-shadow-sm">I love you ❤️</h1>
            <p className="text-rose-400 font-bold tracking-widest text-sm uppercase">Forever & Always</p>
          </div>
        </div>
      </div>
    );
  }

  // Retry Loop: Sadness + Indefinite Retry
  if (viewState === 'TRY_AGAIN') {
    return (
      <div className="max-w-md w-full bg-white/90 backdrop-blur-md p-10 rounded-3xl shadow-2xl border border-rose-100 text-center animate-in slide-in-from-top-4 duration-300">
        <div className="text-8xl mb-8 animate-bounce">😢</div>
        <h1 className="text-3xl font-bold text-rose-800 mb-4 italic">Try again 😢</h1>
        <p className="text-rose-400 mb-8 px-4">That wasn't the right answer... are you sure you want to say that? 💔</p>
        <button
          onClick={() => setViewState('PROPOSAL')}
          className="w-full py-5 bg-rose-500 text-white font-bold rounded-2xl shadow-xl hover:bg-rose-600 transition-all flex items-center justify-center gap-3 active:scale-95 group"
        >
          <RefreshCw className="w-5 h-5 group-hover:rotate-180 transition-transform duration-500" />
          Give it another thought!
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-md w-full bg-gradient-to-br from-rose-100/90 to-pink-100/90 backdrop-blur-md p-8 rounded-3xl shadow-2xl border-4 border-white animate-in zoom-in duration-500">
      <div className="text-center mb-10">
        <div className="inline-block p-4 bg-white/50 rounded-full mb-6 animate-pulse">
          <Heart className="w-12 h-12 text-rose-500 fill-rose-500" />
        </div>
        <h2 className="text-4xl font-romantic text-rose-700 leading-tight">
          {question}
        </h2>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <button
          onClick={handleYesClick}
          className="py-6 px-8 bg-gradient-to-r from-rose-500 to-pink-500 text-white text-xl font-bold rounded-2xl shadow-xl hover:scale-110 active:scale-95 transition-all flex items-center justify-center gap-2"
        >
          💖 Yes
        </button>
        <button
          onClick={handleNoClick}
          className="py-6 px-8 bg-white text-rose-500 text-xl font-bold rounded-2xl shadow-md border-2 border-rose-100 hover:bg-rose-50 active:scale-95 transition-all flex items-center justify-center gap-2"
        >
          ❌ No
        </button>
      </div>
    </div>
  );
};

export default RecipientView;
