import React, { useState, useEffect } from 'react';
import { X, CheckCircle2, PieChart, Sparkles, Send, Mail, User } from 'lucide-react';

export default function WaitlistModal({ isOpen, onClose }) {
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('Crypto Trader');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Enter a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#162447]/75 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl border border-[#162447]/10 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-[#162447] text-white p-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#C9A84C]/20 border border-[#C9A84C]/40 flex items-center justify-center text-[#C9A84C]">
              <PieChart className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-display font-bold text-lg text-white">
                Bubble Markets Waitlist
              </h3>
              <p className="text-xs text-gray-300">
                Early access to visual market sentiment heatmaps
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-gray-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {submitted ? (
            <div className="text-center py-6">
              <div className="w-12 h-12 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600 mx-auto mb-3">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h4 className="font-display font-bold text-lg text-[#162447] mb-1">
                You're on the priority list!
              </h4>
              <p className="text-xs text-[#667085] mb-6">
                We'll email you at <span className="font-semibold text-[#162447]">{email}</span> the moment Bubble Markets beta invites drop.
              </p>
              <button
                onClick={() => {
                  setSubmitted(false);
                  setEmail('');
                  onClose();
                }}
                className="px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-[#162447] hover:bg-[#0e172e]"
              >
                Done
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#162447] mb-1.5">
                  Email Address <span className="text-rose-500">*</span>
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="trader@domain.com"
                  className={`w-full px-3.5 py-2.5 rounded-lg border text-sm text-[#162447] placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#C9A84C]/50 ${
                    error ? 'border-rose-400 bg-rose-50/20' : 'border-gray-200'
                  }`}
                />
                {error && <p className="text-xs text-rose-600 mt-1">{error}</p>}
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#162447] mb-1.5">
                  Primary Market Focus
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {['Crypto Trader', 'Forex Trader', 'Fund / Desk'].map((item) => (
                    <button
                      type="button"
                      key={item}
                      onClick={() => setRole(item)}
                      className={`py-2 px-2 text-xs font-medium rounded-lg border text-center transition-all ${
                        role === item
                          ? 'bg-[#162447] text-white border-[#162447]'
                          : 'bg-[#F7F8FA] text-[#162447] border-gray-200 hover:bg-gray-100'
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-3 rounded-xl font-semibold text-sm text-[#162447] bg-[#C9A84C] hover:bg-[#b8973b] transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Request Early Access</span>
                  <Sparkles className="w-4 h-4 text-[#162447]" />
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

