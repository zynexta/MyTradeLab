import React from 'react';
import {
  Building2,
  Check,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Cpu,
  Globe,
  Palette,
  Layers,
  Clock,
  Headphones,
} from 'lucide-react';
import { WHITE_LABEL_CONTENT } from '../data/content';

export default function WhiteLabel({ onOpenEnquiry }) {
  return (
    <section
      id="white-label"
      className="py-24 bg-gradient-to-b from-[#0E1935] via-[#132145] to-[#162447] text-white relative overflow-hidden"
    >
      {/* Clean Premium Deep Navy Background matching Product Family */}
      <div className="absolute inset-0 bg-grid-pattern-dark opacity-[0.16] pointer-events-none" />
      <div
        className="absolute -top-24 left-1/2 -translate-x-1/2 w-[800px] h-[420px] pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(56, 189, 248, 0.12) 0%, rgba(37, 99, 235, 0.05) 50%, transparent 75%)',
          filter: 'blur(50px)',
        }}
      />
      <div
        className="absolute bottom-0 left-[12%] w-[460px] h-[380px] pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(37, 99, 235, 0.12) 0%, transparent 70%)',
          filter: 'blur(55px)',
        }}
      />
      <div
        className="absolute top-1/3 right-[10%] w-[440px] h-[360px] pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(56, 189, 248, 0.10) 0%, transparent 70%)',
          filter: 'blur(55px)',
        }}
      />

      {/* Subtle Blue Candlestick Patterns on Both Sides (matching reference design) */}
      {/* Left Candlesticks */}
      <div className="absolute left-6 sm:left-12 top-20 bottom-20 w-40 pointer-events-none opacity-[0.08] select-none z-0 flex items-center justify-between">
        <div className="flex flex-col items-center h-36 justify-center">
          <div className="w-[1.5px] h-8 bg-[#38BDF8]" />
          <div className="w-4 h-18 bg-[#38BDF8] rounded-xs" />
          <div className="w-[1.5px] h-8 bg-[#38BDF8]" />
        </div>
        <div className="flex flex-col items-center h-48 justify-center">
          <div className="w-[1.5px] h-10 bg-[#38BDF8]" />
          <div className="w-4.5 h-24 bg-[#38BDF8] rounded-xs" />
          <div className="w-[1.5px] h-10 bg-[#38BDF8]" />
        </div>
        <div className="flex flex-col items-center h-40 justify-center">
          <div className="w-[1.5px] h-8 bg-[#38BDF8]" />
          <div className="w-4 h-20 bg-[#38BDF8] rounded-xs" />
          <div className="w-[1.5px] h-8 bg-[#38BDF8]" />
        </div>
      </div>

      {/* Right Candlesticks (Rising Pattern matching reference image) */}
      <div className="absolute right-6 sm:right-12 top-16 bottom-16 w-44 pointer-events-none opacity-[0.09] select-none z-0 flex items-center justify-between">
        <div className="flex flex-col items-center h-36 justify-center">
          <div className="w-[1.5px] h-8 bg-[#38BDF8]" />
          <div className="w-4 h-16 bg-[#38BDF8] rounded-xs" />
          <div className="w-[1.5px] h-8 bg-[#38BDF8]" />
        </div>
        <div className="flex flex-col items-center h-52 justify-center">
          <div className="w-[1.5px] h-12 bg-[#38BDF8]" />
          <div className="w-4.5 h-26 bg-[#38BDF8] rounded-xs" />
          <div className="w-[1.5px] h-12 bg-[#38BDF8]" />
        </div>
        <div className="flex flex-col items-center h-64 justify-center">
          <div className="w-[1.5px] h-14 bg-[#38BDF8]" />
          <div className="w-5 h-32 bg-[#38BDF8] rounded-xs" />
          <div className="w-[1.5px] h-14 bg-[#38BDF8]" />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Business Value Proposition */}
          <div className="lg:col-span-7 flex flex-col items-start">
            
            {/* Label */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.06] border border-white/15 text-xs font-semibold text-slate-200 tracking-wider uppercase mb-4">
              <Building2 className="w-3.5 h-3.5 text-[#D1AD4F]" />
              <span>{WHITE_LABEL_CONTENT.label}</span>
            </div>

            {/* Heading */}
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-[1.15] mb-6">
              {WHITE_LABEL_CONTENT.heading}
            </h2>

            {/* Body */}
            <p className="text-gray-300 text-base sm:text-lg leading-relaxed mb-8 max-w-2xl font-normal">
              {WHITE_LABEL_CONTENT.body}
            </p>

            {/* Features List with Subtle Accents */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full mb-10">
              {WHITE_LABEL_CONTENT.features.map((feature, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3 p-3.5 rounded-xl bg-white/[0.05] border border-white/10 hover:border-white/25 transition-colors"
                >
                  <div className="w-5 h-5 rounded-full bg-white/[0.08] border border-white/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-3 h-3 text-[#D1AD4F]" />
                  </div>
                  <span className="text-sm font-medium text-gray-200">
                    {feature}
                  </span>
                </div>
              ))}
            </div>

            {/* CTA Button */}
            <button
              onClick={onOpenEnquiry}
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-lg font-semibold text-[#162447] bg-[#D1AD4F] hover:bg-[#c29d3f] active:scale-[0.98] transition-all shadow-[0_8px_24px_rgba(7,13,28,0.35)] hover:shadow-[0_12px_28px_rgba(7,13,28,0.45)] text-sm sm:text-base group cursor-pointer"
            >
              <span>{WHITE_LABEL_CONTENT.ctaText}</span>
              <ArrowRight className="w-4 h-4 text-[#162447] group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Right Column: Premium Example Platform Card */}
          <div className="lg:col-span-5 w-full">
            <div className="relative">
              <div className="relative bg-[#0e172e] rounded-2xl border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.45)] p-6 sm:p-7 overflow-hidden">
                
                {/* Card Header */}
                <div className="flex items-center justify-between pb-5 border-b border-white/10 mb-5">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-[#C9A84C] text-[#162447]">
                      {WHITE_LABEL_CONTENT.exampleCard.badge}
                    </span>
                    <span className="text-xs text-gray-400 font-medium">
                      Turnkey Deployment
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-emerald-400 font-mono-num font-semibold">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    Production Ready
                  </div>
                </div>

                {/* Fictional Brand Presentation */}
                <div className="bg-white/5 rounded-xl p-4 border border-white/10 mb-5">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <div className="font-display font-bold text-xl text-white tracking-tight flex items-center gap-2">
                        <span>TradingZen</span>
                        <span className="text-xs px-2 py-0.5 rounded bg-white/10 text-gray-300 font-normal">
                          Custom Domain
                        </span>
                      </div>
                      <div className="text-xs text-[#C9A84C] font-medium mt-0.5">
                        {WHITE_LABEL_CONTENT.exampleCard.attribution}
                      </div>
                    </div>

                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#C9A84C] to-amber-600 flex items-center justify-center text-white font-bold text-sm shadow-md">
                      TZ
                    </div>
                  </div>

                  {/* Browser Mockup URL Bar with clean white translucent border */}
                  <div className="bg-[#162447] rounded-lg px-3.5 py-2 flex items-center gap-2 text-xs font-mono-num text-gray-400 border border-white/20">
                    <Globe className="w-3.5 h-3.5 text-[#C9A84C]" />
                    <span className="text-white font-medium">portal.tradingzen.com</span>
                    <span className="ml-auto text-[10px] text-emerald-400 bg-emerald-950/60 px-1.5 py-0.5 rounded border border-emerald-500/20">SSL</span>
                  </div>
                </div>

                {/* Tier Highlights */}
                <div className="mb-5">
                  <div className="text-xs text-gray-400 mb-2 font-medium">Available Tiers:</div>
                  <div className="grid grid-cols-3 gap-2">
                    {WHITE_LABEL_CONTENT.exampleCard.tiers.map((tier, i) => (
                      <div
                        key={tier}
                        className={`text-center py-2 px-1 rounded-lg text-xs font-semibold border ${
                          i === 1
                            ? 'bg-[#C9A84C]/15 border-[#C9A84C] text-[#C9A84C]'
                            : 'bg-white/5 border-white/10 text-gray-300'
                        }`}
                      >
                        {tier}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Setup & Support Highlights */}
                <div className="bg-white/5 rounded-xl p-4 border border-white/10 mb-4">
                  <div className="text-sm font-semibold text-white mb-2">
                    {WHITE_LABEL_CONTENT.exampleCard.tagline}
                  </div>
                  <div className="grid grid-cols-2 gap-3 text-xs text-gray-300">
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-[#C9A84C]" />
                      <span>2-week setup</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Headphones className="w-4 h-4 text-[#C9A84C]" />
                      <span>Dedicated support</span>
                    </div>
                  </div>
                </div>

                {/* Mandatory Fictional Example Disclaimer */}
                <p className="text-[11px] text-gray-400 italic text-center">
                  {WHITE_LABEL_CONTENT.exampleCard.disclaimer}
                </p>

              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

