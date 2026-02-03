
import React, { useState, useEffect } from 'react';
// Added Heart import from lucide-react
import { Heart } from 'lucide-react';
import CreatorView from './components/CreatorView';
import RecipientView from './components/RecipientView';
import LandingPage from './components/LandingPage';
import Header from './components/Header';
import LoginModal from './components/LoginModal';
import HeartBackground from './components/HeartBackground';
import { ViewType, User } from './types';

const App: React.FC = () => {
  const [view, setView] = useState<ViewType>('LANDING');
  const [recipientData, setRecipientData] = useState<{ id: string; question: string } | null>(null);
  const [user, setUser] = useState<User>({ email: '', isLoggedIn: false });
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash.startsWith('#/love/')) {
        const parts = hash.split('/');
        const idWithQuery = parts[2];
        const [id, queryStr] = idWithQuery.split('?');
        
        const params = new URLSearchParams(queryStr || '');
        const encodedQ = params.get('q');
        let question = 'Will you be my Valentine?';
        
        if (encodedQ) {
          try {
            question = decodeURIComponent(atob(encodedQ));
          } catch (e) {
            console.error('Failed to decode question', e);
          }
        }
        
        setRecipientData({ id, question });
        setView('RECIPIENT');
      } else {
        setRecipientData(null);
        setView('LANDING');
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    handleHashChange();

    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleLogin = (email: string) => {
    setUser({ email, isLoggedIn: true });
    setIsLoginModalOpen(false);
    // If they were trying to create a link, move them to the creator
    if (view === 'LANDING') {
      setView('CREATOR');
    }
  };

  const handleLogout = () => {
    setUser({ email: '', isLoggedIn: false });
    setView('LANDING');
    window.location.hash = '';
  };

  const navigateToHome = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (view !== 'RECIPIENT') {
      setView('LANDING');
      window.location.hash = '';
    }
  };

  const navigateToContact = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleCreateCTA = () => {
    if (user.isLoggedIn) {
      setView('CREATOR');
    } else {
      setIsLoginModalOpen(true);
    }
  };

  return (
    <main className="min-h-screen w-full flex flex-col items-center justify-start relative overflow-x-hidden">
      {/* Backgrounds */}
      <div className="fixed inset-0 bg-gradient-to-br from-rose-50 via-pink-50 to-lavender-50 z-[-2]" />
      <HeartBackground />
      <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-rose-200/10 blur-[120px] rounded-full z-[-1]" />

      {/* Navigation Header - Only on Landing/Creator */}
      {view !== 'RECIPIENT' && (
        <Header 
          isLoggedIn={user.isLoggedIn}
          onLoginClick={() => setIsLoginModalOpen(true)}
          onHomeClick={navigateToHome}
          onContactClick={navigateToContact}
          onLogout={handleLogout}
        />
      )}

      {/* Main Content Area */}
      <div className="w-full flex flex-col items-center z-10 pt-4">
        {view === 'LANDING' && (
          <LandingPage onCreateClick={handleCreateCTA} />
        )}

        {view === 'CREATOR' && (
          <div className="min-h-screen flex items-center justify-center py-20">
            <CreatorView />
          </div>
        )}

        {view === 'RECIPIENT' && recipientData && (
          <div className="min-h-screen flex items-center justify-center px-6">
            <RecipientView id={recipientData.id} question={recipientData.question} />
          </div>
        )}
      </div>

      <LoginModal 
        isOpen={isLoginModalOpen}
        onClose={() => setIsLoginModalOpen(false)}
        onLogin={handleLogin}
      />

      <footer className="w-full py-12 flex flex-col items-center gap-4 bg-white/30 backdrop-blur-sm border-t border-rose-100 mt-auto">
        <div className="flex items-center gap-2">
          <Heart className="w-4 h-4 text-rose-400 fill-rose-400" />
          <span className="font-romantic text-xl text-rose-600 font-bold">Love Link</span>
        </div>
        <div className="text-rose-300 text-xs font-medium uppercase tracking-[0.2em]">
          Copyright &copy; 2026 Love Link. All rights reserved.
        </div>
      </footer>
    </main>
  );
};

export default App;
