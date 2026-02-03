
import React from 'react';
import { Heart, Link, MessageCircle, Sparkles, Star } from 'lucide-react';

interface LandingPageProps {
  onCreateClick: () => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onCreateClick }) => {
  return (
    <div className="w-full pt-20 pb-20">
      {/* Hero Section */}
      <section id="home" className="px-6 py-20 md:py-32 flex flex-col items-center text-center">
        <div className="animate-in fade-in slide-in-from-top-4 duration-1000">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-rose-100 rounded-full text-rose-600 text-sm font-bold mb-6">
            <Sparkles className="w-4 h-4" />
            <span>Spreading Love Since 2024</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold text-rose-900 mb-6 leading-tight max-w-4xl mx-auto">
            One question. One link. One <span className="font-romantic text-rose-600">unforgettable</span> answer 💖
          </h1>
          <p className="text-lg md:text-xl text-rose-500 mb-10 max-w-2xl mx-auto leading-relaxed">
            Create a love question, share a private link, and let love do the rest. Simple, beautiful, and completely romantic.
          </p>
          <button 
            onClick={onCreateClick}
            className="group relative px-10 py-5 bg-gradient-to-r from-rose-500 to-pink-500 text-white text-xl font-bold rounded-full shadow-2xl shadow-rose-200 hover:scale-105 active:scale-95 transition-all flex items-center gap-3"
          >
            <span>Create Your Love Link</span>
            <Heart className="w-6 h-6 group-hover:fill-white transition-all" />
          </button>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="px-6 py-24 bg-white/40 backdrop-blur-sm border-y border-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-rose-900 mb-4">How It Works</h2>
            <p className="text-rose-500">Three simple steps to a magical moment</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-8 bg-white/60 rounded-3xl shadow-lg border border-rose-50 text-center hover:translate-y-[-8px] transition-transform">
              <div className="text-4xl mb-4">✍️</div>
              <h3 className="text-xl font-bold text-rose-800 mb-3">Write your love question</h3>
              <p className="text-rose-400 text-sm leading-relaxed">Express your feelings in a simple question that comes straight from the heart.</p>
            </div>
            <div className="p-8 bg-white/60 rounded-3xl shadow-lg border border-rose-50 text-center hover:translate-y-[-8px] transition-transform">
              <div className="text-4xl mb-4">🔗</div>
              <h3 className="text-xl font-bold text-rose-800 mb-3">Get a private link</h3>
              <p className="text-rose-400 text-sm leading-relaxed">Instantly generate a beautiful, unique URL that's ready to be shared with your special someone.</p>
            </div>
            <div className="p-8 bg-white/60 rounded-3xl shadow-lg border border-rose-50 text-center hover:translate-y-[-8px] transition-transform">
              <div className="text-4xl mb-4">💖</div>
              <h3 className="text-xl font-bold text-rose-800 mb-3">Watch love unfold</h3>
              <p className="text-rose-400 text-sm leading-relaxed">Experience the joy as they open your link and respond to your romantic invitation.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="px-6 py-24">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-rose-900 mb-4 font-romantic">Love Stories from Our Users 💞</h2>
            <p className="text-rose-500">Real connections made through Love Link</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { 
                name: "Sarah", 
                text: "Love Link brought laughter and love back into our relationship after a tough month. It's truly magical.", 
                img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150&h=150" 
              },
              { 
                name: "Michael", 
                text: "I used it to ask her to our first formal date. The 'Yes' logic made her giggle so much! Best $1 spent.", 
                img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150&h=150" 
              },
              { 
                name: "Emily", 
                text: "It's the little things. This made our anniversary morning feel like a romantic movie. Highly recommend!", 
                img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150&h=150" 
              },
              { 
                name: "Jessica", 
                text: "Finally a way to be romantic without it feeling forced. Simple, sweet, and emotionally genuine.", 
                img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150&h=150" 
              }
            ].map((t, i) => (
              <div key={i} className="group p-6 bg-white rounded-2xl shadow-md border border-rose-50 hover:shadow-xl transition-shadow">
                <div className="flex items-center gap-1 text-amber-400 mb-4">
                  {[...Array(5)].map((_, j) => <Star key={j} className="w-3 h-3 fill-current" />)}
                </div>
                <p className="text-rose-700 italic mb-6 text-sm leading-relaxed">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-rose-100 flex items-center justify-center overflow-hidden border border-rose-100">
                    <img src={t.img} alt={t.name} className="w-full h-full object-cover" />
                  </div>
                  <span className="font-bold text-rose-900">{t.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="px-6 py-24 bg-rose-50/50">
        <div className="max-w-4xl mx-auto bg-gradient-to-br from-rose-500 to-pink-500 rounded-[3rem] p-1 shadow-2xl overflow-hidden">
          <div className="bg-white rounded-[2.8rem] p-12 text-center relative overflow-hidden">
            {/* Background Accent */}
            <div className="absolute top-0 right-0 translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-rose-100/50 blur-3xl rounded-full" />
            
            <h2 className="text-4xl font-bold text-rose-900 mb-4">Simple, Fair Pricing</h2>
            <p className="text-rose-400 mb-8 max-w-md mx-auto">No subscriptions. No pressure. Just one magical moment for $1.</p>
            
            <div className="flex items-center justify-center gap-2 mb-8">
              <span className="text-6xl font-black text-rose-600">$1</span>
              <span className="text-rose-300 font-bold uppercase tracking-widest text-sm">/ Link</span>
            </div>

            <button 
              onClick={onCreateClick}
              className="px-10 py-4 bg-rose-500 text-white font-bold rounded-2xl shadow-lg shadow-rose-200 hover:bg-rose-600 transition-all mb-4"
            >
              Get Your Link Now
            </button>
            <p className="text-xs text-rose-300">Safe, secure, and 100% romantic.</p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="px-6 py-24 border-t border-rose-100">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-rose-900 mb-6">Let's Connect</h2>
          <p className="text-rose-500 mb-8 max-w-lg mx-auto">Have questions or feedback? We'd love to hear from you. After all, love is all about communication!</p>
          <div className="flex flex-col items-center gap-4">
            <a href="mailto:bonifacethuo@proton.me" className="flex items-center gap-2 text-rose-600 font-bold hover:text-rose-400 transition-colors bg-rose-50 px-6 py-3 rounded-full border border-rose-100">
              <MessageCircle className="w-5 h-5" />
              bonifacethuo@proton.me
            </a>
            <div className="flex items-center gap-6 mt-4 opacity-40">
              <div className="w-8 h-8 rounded-full bg-rose-900" />
              <div className="w-8 h-8 rounded-full bg-rose-900" />
              <div className="w-8 h-8 rounded-full bg-rose-900" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
