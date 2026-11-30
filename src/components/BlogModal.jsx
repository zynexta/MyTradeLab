import React, { useEffect } from 'react';
import { X, BookOpen, ArrowRight, Calendar, Clock } from 'lucide-react';

export default function BlogModal({ isOpen, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const posts = [
    {
      title: 'Algorithmic Signal Filtering: Reducing False Breakouts in Choppy Markets',
      excerpt: 'How multi-timeframe volatility bands and order-flow confluence filter out 42% of unprofitable whipsaws in BTC and Nifty intraday trading.',
      date: 'November 18, 2026',
      readTime: '6 min read',
      tag: 'Quantitative Research',
    },
    {
      title: 'Why Market Sentiment Bubbles Outperform Traditional Screener Tables',
      excerpt: 'Visualizing relative capital rotation across asset clusters enables traders to spot sector momentum shifts 15 minutes before static tables.',
      date: 'November 12, 2026',
      readTime: '4 min read',
      tag: 'Visual Analytics',
    },
    {
      title: 'White-Label Trading Infrastructure: The Complete B2B Launch Blueprint',
      excerpt: 'A comprehensive technical and operational breakdown of launching a branded prop desk or brokerage platform in under 14 days.',
      date: 'November 05, 2026',
      readTime: '8 min read',
      tag: 'B2B & White-Label',
    },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#162447]/75 backdrop-blur-sm overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-[#162447]/10 overflow-hidden my-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-[#162447] text-white p-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#C9A84C]/20 border border-[#C9A84C]/40 flex items-center justify-center text-[#C9A84C]">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-display font-bold text-lg text-white">
                MyTradeLab Research & Engineering
              </h3>
              <p className="text-xs text-gray-300">
                Insights, quantitative methodologies, and market technology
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
        <div className="p-6 sm:p-7 space-y-5">
          {posts.map((post, i) => (
            <div
              key={i}
              className="p-5 rounded-xl border border-gray-100 hover:border-[#C9A84C]/40 bg-[#F7F8FA] hover:bg-white transition-all group"
            >
              <div className="flex items-center justify-between text-xs text-[#667085] mb-2">
                <span className="font-semibold text-[#C9A84C] uppercase tracking-wider text-[10px] bg-[#C9A84C]/10 px-2 py-0.5 rounded">
                  {post.tag}
                </span>
                <div className="flex items-center gap-3">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {post.date}
                  </span>
                  <span>·</span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {post.readTime}
                  </span>
                </div>
              </div>

              <h4 className="font-display font-bold text-base text-[#162447] group-hover:text-[#C9A84C] transition-colors mb-2">
                {post.title}
              </h4>
              <p className="text-xs sm:text-sm text-[#667085] leading-relaxed mb-3">
                {post.excerpt}
              </p>
              <div className="inline-flex items-center gap-1 text-xs font-semibold text-[#162447]">
                <span>Read paper</span>
                <ArrowRight className="w-3 h-3 text-[#C9A84C] group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          ))}

          <div className="pt-2 flex justify-end">
            <button
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl font-semibold text-sm bg-[#162447] text-white hover:bg-[#0e172e] transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

