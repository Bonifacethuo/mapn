
import React, { useState, useEffect } from 'react';
import { Heart, Send, Copy, Check, Mail, User, Sparkles } from 'lucide-react';
import { saveSenderInfo } from '../utils/storage';

const CreatorView: React.FC = () => {
  const [question, setQuestion] = useState('Will you be my Valentine?');
  const [generatedLink, setGeneratedLink] = useState('');
  const [linkId, setLinkId] = useState('');
  const [step, setStep] = useState<'INPUT' | 'SENDER_INFO' | 'COMPOSER'>('INPUT');
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedMsg, setCopiedMsg] = useState(false);

  const generateLink = () => {
    const id = Math.random().toString(36).substring(2, 9);
    const encodedQuestion = btoa(encodeURIComponent(question));
    const url = `${window.location.origin}${window.location.pathname}#/love/${id}?q=${encodedQuestion}`;
    setGeneratedLink(url);
    setLinkId(id);
    setStep('SENDER_INFO');
  };

  const handleSenderInfoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    saveSenderInfo(linkId, { email: senderEmail, name: senderName });
    
    const defaultMsg = `Hi my love 💖,\n\nI made something special just for you.\nPlease open this link when you have a quiet moment, it comes straight from my heart 💌\n\n${generatedLink}\n\nWith all my love,\n${senderName || '[Your Name]'}`;
    setMessage(defaultMsg);
    setStep('COMPOSER');
  };

  const copyLinkOnly = () => {
    navigator.clipboard.writeText(generatedLink);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const copyFullMessage = () => {
    navigator.clipboard.writeText(message);
    setCopiedMsg(true);
    setTimeout(() => setCopiedMsg(false), 2000);
  };

  return (
    <div className="max-w-md w-full bg-white/80 backdrop-blur-md p-8 rounded-3xl shadow-2xl border border-rose-100 animate-in fade-in zoom-in duration-500">
      <div className="text-center mb-6">
        <div className="inline-block p-3 bg-rose-100 rounded-full mb-3">
          <Heart className="w-8 h-8 text-rose-500 fill-rose-500" />
        </div>
        <h1 className="text-3xl font-bold text-rose-600 mb-1 font-romantic">Love Link</h1>
        <p className="text-rose-400 text-sm">
          {step === 'INPUT' && "Create a special moment"}
          {step === 'SENDER_INFO' && "Notification Setup"}
          {step === 'COMPOSER' && "Compose Your Message"}
        </p>
      </div>

      {step === 'INPUT' && (
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-semibold text-rose-700 mb-2">Your Romantic Question</label>
            <textarea
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              className="w-full p-4 rounded-2xl border-2 border-rose-100 focus:border-rose-300 focus:outline-none text-rose-700 transition-colors resize-none h-32"
              placeholder="e.g. Will you be my Valentine?"
            />
          </div>
          <button
            onClick={generateLink}
            className="w-full py-4 px-6 bg-gradient-to-r from-rose-500 to-pink-500 text-white font-bold rounded-2xl shadow-lg shadow-rose-200 hover:scale-[1.02] transition-transform flex items-center justify-center gap-2 group"
          >
            Generate My Love Link
            <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </button>
        </div>
      )}

      {step === 'SENDER_INFO' && (
        <form onSubmit={handleSenderInfoSubmit} className="space-y-4 animate-in slide-in-from-right-4 duration-300">
          <div className="p-4 bg-rose-50/50 rounded-2xl border border-rose-100 text-xs text-rose-600 mb-2">
            Enter your details to receive a notification when your partner responds! 🔔
          </div>
          <div className="relative">
            <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-rose-300" />
            <input
              type="text"
              required
              value={senderName}
              onChange={(e) => setSenderName(e.target.value)}
              placeholder="Your Name"
              className="w-full pl-12 pr-4 py-3.5 bg-white border-2 border-rose-50 rounded-2xl outline-none focus:border-rose-200 text-rose-700"
            />
          </div>
          <div className="relative">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-rose-300" />
            <input
              type="email"
              required
              value={senderEmail}
              onChange={(e) => setSenderEmail(e.target.value)}
              placeholder="Your Email for Notifications"
              className="w-full pl-12 pr-4 py-3.5 bg-white border-2 border-rose-50 rounded-2xl outline-none focus:border-rose-200 text-rose-700"
            />
          </div>
          <button
            type="submit"
            className="w-full py-4 bg-rose-500 text-white font-bold rounded-2xl shadow-lg hover:bg-rose-600 transition-all flex items-center justify-center gap-2"
          >
            Continue to Message
            <Sparkles className="w-5 h-5" />
          </button>
        </form>
      )}

      {step === 'COMPOSER' && (
        <div className="space-y-4 animate-in slide-in-from-right-4 duration-300">
          <div className="relative">
            <label className="block text-xs font-bold text-rose-400 uppercase tracking-widest mb-2 ml-1">Message Composer</label>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full p-4 rounded-2xl border-2 border-rose-100 focus:border-rose-300 focus:outline-none text-rose-700 transition-colors resize-none h-48 text-sm leading-relaxed"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={copyFullMessage}
              className={`py-3.5 rounded-xl flex items-center justify-center gap-2 transition-all font-bold text-sm ${
                copiedMsg ? 'bg-green-500 text-white' : 'bg-rose-500 text-white hover:bg-rose-600'
              }`}
            >
              {copiedMsg ? <Check className="w-4 h-4" /> : <Mail className="w-4 h-4" />}
              {copiedMsg ? 'Copied!' : 'Copy Message'}
            </button>
            <button
              onClick={copyLinkOnly}
              className={`py-3.5 rounded-xl flex items-center justify-center gap-2 transition-all font-bold text-sm ${
                copiedLink ? 'bg-green-500 text-white' : 'bg-rose-100 text-rose-600 hover:bg-rose-200'
              }`}
            >
              {copiedLink ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              {copiedLink ? 'Copied!' : 'Copy Link Only'}
            </button>
          </div>

          <div className="text-center p-3 bg-amber-50 rounded-xl border border-amber-100">
            <p className="text-[10px] text-amber-700 uppercase font-bold tracking-tighter">
              ⚠️ Link expires after 3 successful views
            </p>
          </div>
          
          <button
            onClick={() => setStep('INPUT')}
            className="w-full text-rose-400 hover:text-rose-600 text-xs font-medium transition-colors"
          >
            Start Over
          </button>
        </div>
      )}
    </div>
  );
};

export default CreatorView;
