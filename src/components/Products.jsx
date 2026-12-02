import React from 'react';
import {
  CheckCircle2,
  TrendingUp,
  Zap,
  BarChart3,
  Users,
  Box,
  Target,
  Handshake,
  ArrowUpRight,
  Sparkles,
} from 'lucide-react';
import { PRODUCTS_CONTENT, STATS_BAND } from '../data/content';

export default function Products({ onExploreSignalQ, onJoinWaitlist }) {
  return (
    <section
      id="products"
      className="py-20 sm:py-28 relative overflow-hidden bg-gradient-to-b from-[#0E1935] via-[#132145] to-[#162447] scroll-mt-16"
    >
      
      {/* 1. Clean Premium Deep Navy Background with Soft Luminous Ambient Glows */}
      <div className="absolute inset-0 pointer-events-none z-0">
        {/* Crisp Architectural Grid */}
        <div className="absolute inset-0 bg-grid-pattern-dark opacity-[0.16]" />

        {/* Top-Center Soft Royal Blue Ambient Glow */}
        <div
          className="absolute -top-24 left-1/2 -translate-x-1/2 w-[800px] h-[420px]"
          style={{
            background: 'radial-gradient(ellipse at center, rgba(56, 189, 248, 0.14) 0%, rgba(37, 99, 235, 0.06) 50%, transparent 75%)',
            filter: 'blur(50px)'
          }}
        />

        {/* Subtle Card-Behind Ambient Depth Glows */}
        <div
          className="absolute top-1/3 left-[12%] w-[460px] h-[380px]"
          style={{
            background: 'radial-gradient(circle, rgba(37, 99, 235, 0.12) 0%, transparent 70%)',
            filter: 'blur(55px)'
          }}
        />
        <div
          className="absolute bottom-16 right-[12%] w-[480px] h-[380px]"
          style={{
            background: 'radial-gradient(circle, rgba(56, 189, 248, 0.10) 0%, transparent 70%)',
            filter: 'blur(55px)'
          }}
        />

        {/* Low-Opacity Candlesticks (Hidden on mobile for clean look) */}
        <svg
          className="hidden sm:block w-full h-full"
          viewBox="0 0 1440 950"
          preserveAspectRatio="none"
          fill="none"
        >

          {/* Low-Opacity Candlestick Cluster on Right Side */}
          {/* Right Cluster */}
          <g fill="#38BDF8" opacity="0.08">
            <rect x="1310" y="260" width="10" height="55" rx="1" />
            <line x1="1315" y1="235" x2="1315" y2="340" stroke="#38BDF8" strokeWidth="1.5" />

            <rect x="1335" y="210" width="10" height="75" rx="1" />
            <line x1="1340" y1="180" x2="1340" y2="310" stroke="#38BDF8" strokeWidth="1.5" />

            <rect x="1360" y="270" width="10" height="40" rx="1" />
            <line x1="1365" y1="250" x2="1365" y2="335" stroke="#38BDF8" strokeWidth="1.5" />
          </g>
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* 2. Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-16">
          {/* Badge Pill */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.06] backdrop-blur-md border border-white/15 shadow-sm text-xs font-semibold text-slate-200 tracking-wide mb-4 hover:border-[#38BDF8]/40 transition-colors">
            <Box className="w-3.5 h-3.5 text-[#38BDF8]" />
            <span>{PRODUCTS_CONTENT.label}</span>
          </div>

          {/* Heading */}
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-extrabold text-white tracking-tight leading-[1.12] mb-4 drop-shadow-xs">
            Tools built for <span className="text-[#38BDF8]">your edge</span>
          </h2>

          {/* Subheading */}
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl mx-auto font-normal">
            {PRODUCTS_CONTENT.subheading}
          </p>
        </div>

        {/* 3. Product Cards Grid: 2 Distinct Dark Glassmorphic Fintech Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 mb-12 sm:mb-14 items-stretch">

          {/* CARD 1: SignalQ, by MyTradeLab */}
          <div className="product-glass-card rounded-3xl p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden group">
            
            {/* Subtle Top & Bottom Luminous Edge Bars */}
            <div className="absolute top-0 left-10 right-10 h-[1.5px] bg-gradient-to-r from-transparent via-[#38BDF8]/45 to-transparent" />
            <div className="absolute bottom-0 left-10 right-10 h-[1.5px] bg-gradient-to-r from-transparent via-[#38BDF8]/45 to-transparent" />

            <div>
              {/* Top Meta Badges Bar */}
              <div className="flex items-center justify-between gap-3 mb-6">
                {/* Status: LIVE */}
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-300 border border-emerald-400/30 shadow-xs">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  LIVE
                </span>

                {/* Category: Real-time Execution */}
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold text-slate-200 bg-white/[0.06] border border-white/15 shadow-xs">
                  <Zap className="w-3.5 h-3.5 text-[#38BDF8] fill-[#38BDF8]" />
                  <span>Real-time Execution</span>
                </span>
              </div>

              {/* Card Body: 2-Column Split (Text & Checklist / 3D Terminal Preview) */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
                
                {/* Left Column: Product Info & Checklist */}
                <div className="sm:col-span-6 flex flex-col">
                  {/* Brand Icon & Name */}
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-12 h-12 rounded-2xl bg-[#1B2E5B] border border-white/15 flex items-center justify-center shadow-md flex-shrink-0 group-hover:scale-105 transition-transform duration-300">
                      <TrendingUp className="w-6 h-6 text-[#38BDF8]" />
                    </div>
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-white tracking-tight">
                      SignalQ, by MyTradeLab
                    </h3>
                  </div>

                  {/* Description */}
                  <p className="text-sm text-slate-300 leading-relaxed mb-5">
                    Smart buy/sell signals with real-time alerts. Never miss the right trade again.
                  </p>

                  {/* Features List */}
                  <ul className="space-y-2.5 mb-6">
                    <li className="flex items-center gap-2.5 text-xs sm:text-[13px] font-medium text-slate-200">
                      <CheckCircle2 className="w-4 h-4 text-[#38BDF8] flex-shrink-0" />
                      <span>Real-time buy / sell signals</span>
                    </li>
                    <li className="flex items-center gap-2.5 text-xs sm:text-[13px] font-medium text-slate-200">
                      <CheckCircle2 className="w-4 h-4 text-[#38BDF8] flex-shrink-0" />
                      <span>Multi-asset: stocks, crypto, forex</span>
                    </li>
                    <li className="flex items-center gap-2.5 text-xs sm:text-[13px] font-medium text-slate-200">
                      <CheckCircle2 className="w-4 h-4 text-[#38BDF8] flex-shrink-0" />
                      <span>Telegram and push notifications</span>
                    </li>
                  </ul>

                  {/* CTA Button */}
                  <button
                    onClick={onExploreSignalQ}
                    className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg text-sm font-semibold text-white bg-gradient-to-r from-[#2563EB] to-[#3B82F6] hover:from-[#1D4ED8] hover:to-[#2563EB] active:scale-[0.98] shadow-[0_8px_22px_rgba(37,99,235,0.35)] transition-all cursor-pointer w-fit group/btn"
                  >
                    <span>Explore SignalQ</span>
                    <span className="font-bold group-hover/btn:translate-x-1 transition-transform duration-200">→</span>
                  </button>
                </div>

                {/* Right Column: 3D Trading Terminal Preview with Floating BUY SIGNAL */}
                <div className="sm:col-span-6 relative pt-4 sm:pt-0">
                  
                  {/* Ambient Neon Cyan Floor Glow */}
                  <div 
                    className="absolute -bottom-4 right-2 w-48 h-20 pointer-events-none"
                    style={{
                      background: 'radial-gradient(circle, rgba(56, 189, 248, 0.35) 0%, transparent 75%)',
                      filter: 'blur(22px)'
                    }}
                  />

                  {/* 3D Tilted Terminal Container */}
                  <div 
                    className="relative mx-auto max-w-[240px] sm:max-w-none"
                    style={{
                      perspective: '900px',
                      transformStyle: 'preserve-3d'
                    }}
                  >
                    
                    {/* Floating 3D BUY SIGNAL Notification Badge */}
                    <div 
                      className="absolute -top-5 sm:-top-6 right-2 sm:right-3 z-30 bg-[#0D1A36]/95 backdrop-blur-md rounded-xl py-1.5 px-3 border border-emerald-400/40 shadow-[0_12px_24px_rgba(16,185,129,0.25)] flex items-center gap-2 animate-float-buysignal"
                    >
                      <div className="w-6 h-6 rounded-lg bg-emerald-500 flex items-center justify-center text-white font-bold text-xs shadow-xs">
                        ↑
                      </div>
                      <div className="leading-tight">
                        <div className="text-[10px] font-extrabold text-emerald-400 tracking-wider">
                          BUY SIGNAL
                        </div>
                        <div className="text-[11px] font-bold text-white font-mono-num">
                          BTC/USDT
                        </div>
                      </div>
                    </div>

                    {/* Dark Tablet Device */}
                    <div 
                      className="bg-[#091122] rounded-2xl p-2.5 sm:p-3 border border-[#38BDF8]/35 shadow-[0_18px_38px_rgba(7,13,28,0.6),0_0_24px_rgba(56,189,248,0.12)]"
                      style={{
                        transform: 'rotateY(-11deg) rotateX(6deg)',
                        transformStyle: 'preserve-3d'
                      }}
                    >
                      {/* Top Header Row of Terminal */}
                      <div className="flex items-center justify-between pb-2 mb-2 border-b border-white/10 text-[10px]">
                        <div className="flex items-center gap-1.5">
                          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                          <span className="font-bold text-white font-mono-num">BTC/USDT</span>
                          <span className="text-gray-400 text-[9px]">15m</span>
                        </div>
                        <span className="text-[#38BDF8] font-mono-num font-semibold">$94,480</span>
                      </div>

                      {/* Candlestick Wave SVG */}
                      <svg className="w-full h-28 sm:h-32" viewBox="0 0 200 110" fill="none">
                        <defs>
                          <linearGradient id="sqChartGlow" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#10B981" stopOpacity="0.25" />
                            <stop offset="100%" stopColor="#10B981" stopOpacity="0" />
                          </linearGradient>
                        </defs>

                        {/* Subtle Grid Lines */}
                        <line x1="0" y1="30" x2="200" y2="30" stroke="rgba(255,255,255,0.06)" strokeDasharray="3 3" />
                        <line x1="0" y1="65" x2="200" y2="65" stroke="rgba(255,255,255,0.06)" strokeDasharray="3 3" />
                        <line x1="0" y1="95" x2="200" y2="95" stroke="rgba(255,255,255,0.06)" strokeDasharray="3 3" />

                        {/* Fast Moving Average Line */}
                        <path
                          d="M 10 82 C 40 80, 70 85, 100 60 C 130 35, 160 50, 190 22 L 190 105 L 10 105 Z"
                          fill="url(#sqChartGlow)"
                        />
                        <path
                          d="M 10 82 C 40 80, 70 85, 100 60 C 130 35, 160 50, 190 22"
                          stroke="#10B981"
                          strokeWidth="2"
                        />

                        {/* Candlestick Bars */}
                        {/* Red 1 */}
                        <line x1="22" y1="74" x2="22" y2="90" stroke="#EF4444" strokeWidth="1" />
                        <rect x="20" y="78" width="4" height="8" fill="#EF4444" rx="0.5" />

                        {/* Green 2 */}
                        <line x1="42" y1="70" x2="42" y2="88" stroke="#10B981" strokeWidth="1" />
                        <rect x="40" y="74" width="4" height="10" fill="#10B981" rx="0.5" />

                        {/* Red 3 */}
                        <line x1="62" y1="76" x2="62" y2="94" stroke="#EF4444" strokeWidth="1" />
                        <rect x="60" y="80" width="4" height="9" fill="#EF4444" rx="0.5" />

                        {/* Green Surge 4 */}
                        <line x1="82" y1="58" x2="82" y2="82" stroke="#10B981" strokeWidth="1" />
                        <rect x="80" y="62" width="4" height="14" fill="#10B981" rx="0.5" />

                        {/* Green Surge 5 */}
                        <line x1="102" y1="46" x2="102" y2="72" stroke="#10B981" strokeWidth="1" />
                        <rect x="100" y="50" width="4" height="16" fill="#10B981" rx="0.5" />

                        {/* Red dip 6 */}
                        <line x1="122" y1="52" x2="122" y2="74" stroke="#EF4444" strokeWidth="1" />
                        <rect x="120" y="56" width="4" height="10" fill="#EF4444" rx="0.5" />

                        {/* Green Breakout 7 */}
                        <line x1="142" y1="32" x2="142" y2="60" stroke="#10B981" strokeWidth="1" />
                        <rect x="140" y="38" width="4" height="16" fill="#10B981" rx="0.5" />

                        {/* Green Peak 8 */}
                        <line x1="162" y1="20" x2="162" y2="48" stroke="#10B981" strokeWidth="1" />
                        <rect x="160" y="24" width="4" height="18" fill="#10B981" rx="0.5" />

                        {/* Volume Histogram Bars */}
                        {[
                          { x: 20, h: 8, g: false },
                          { x: 40, h: 12, g: true },
                          { x: 60, h: 10, g: false },
                          { x: 80, h: 18, g: true },
                          { x: 100, h: 22, g: true },
                          { x: 120, h: 12, g: false },
                          { x: 140, h: 24, g: true },
                          { x: 160, h: 28, g: true },
                        ].map((b, i) => (
                          <rect
                            key={i}
                            x={b.x}
                            y={105 - b.h}
                            width="4"
                            height={b.h}
                            fill={b.g ? '#10B981' : '#EF4444'}
                            opacity={b.g ? '0.5' : '0.4'}
                            rx="0.5"
                          />
                        ))}
                      </svg>

                      {/* Small Bottom Indicator Row */}
                      <div className="flex items-center justify-between pt-1.5 border-t border-white/5 text-[9px] text-gray-400 font-mono-num">
                        <span>RSI: 64.2 [Bull]</span>
                        <span className="text-emerald-400 font-bold">Accuracy: 94%</span>
                      </div>
                    </div>

                  </div>

                </div>

              </div>
            </div>

          </div>

          {/* CARD 2: Bubble Markets, by MyTradeLab */}
          <div className="product-glass-card rounded-3xl p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden group">
            
            {/* Subtle Top & Bottom Luminous Edge Bars */}
            <div className="absolute top-0 left-10 right-10 h-[1.5px] bg-gradient-to-r from-transparent via-[#38BDF8]/40 to-transparent" />
            <div className="absolute bottom-0 left-10 right-10 h-[1.5px] bg-gradient-to-r from-transparent via-[#D1AD4F]/45 to-transparent" />

            <div>
              {/* Top Meta Badges Bar */}
              <div className="flex items-center justify-between gap-3 mb-6">
                {/* Status: COMING SOON */}
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-[#D1AD4F]/10 text-[#F1D583] border border-[#D1AD4F]/35 shadow-xs">
                  <span className="w-2 h-2 rounded-full bg-[#D1AD4F]" />
                  COMING SOON
                </span>

                {/* Category: Visual Analytics Suite */}
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold text-slate-200 bg-white/[0.06] border border-white/15 shadow-xs">
                  <BarChart3 className="w-3.5 h-3.5 text-[#38BDF8]" />
                  <span>Visual Analytics Suite</span>
                </span>
              </div>

              {/* Card Body: 2-Column Split (Text & Checklist / 3D Bubble Analytics Preview) */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
                
                {/* Left Column: Product Info & Checklist */}
                <div className="sm:col-span-6 flex flex-col">
                  {/* Brand Icon & Name */}
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-12 h-12 rounded-2xl bg-[#1B2E5B] border border-white/15 flex items-center justify-center shadow-md flex-shrink-0 group-hover:scale-105 transition-transform duration-300">
                      {/* Cluster of 3 colored bubbles icon */}
                      <div className="relative w-6 h-6">
                        <span className="absolute top-0 left-0 w-3 h-3 rounded-full bg-[#38BDF8]" />
                        <span className="absolute top-1 right-0 w-3.5 h-3.5 rounded-full bg-[#10B981]" />
                        <span className="absolute bottom-0 left-2 w-3.5 h-3.5 rounded-full bg-[#D1AD4F]" />
                      </div>
                    </div>
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-white tracking-tight">
                      Bubble Markets, by MyTradeLab
                    </h3>
                  </div>

                  {/* Description */}
                  <p className="text-sm text-slate-300 leading-relaxed mb-5">
                    Visual market heatmaps and bubble charts. See market sentiment at a glance.
                  </p>

                  {/* Features List */}
                  <ul className="space-y-2.5 mb-6">
                    <li className="flex items-center gap-2.5 text-xs sm:text-[13px] font-medium text-slate-200">
                      <CheckCircle2 className="w-4 h-4 text-[#38BDF8] flex-shrink-0" />
                      <span>Live market bubble heatmaps</span>
                    </li>
                    <li className="flex items-center gap-2.5 text-xs sm:text-[13px] font-medium text-slate-200">
                      <CheckCircle2 className="w-4 h-4 text-[#38BDF8] flex-shrink-0" />
                      <span>Sector and crypto sentiment view</span>
                    </li>
                    <li className="flex items-center gap-2.5 text-xs sm:text-[13px] font-medium text-slate-200">
                      <CheckCircle2 className="w-4 h-4 text-[#38BDF8] flex-shrink-0" />
                      <span>Daily market mood reports</span>
                    </li>
                  </ul>

                  {/* CTA Button */}
                  <button
                    onClick={onJoinWaitlist}
                    className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg text-sm font-semibold text-white bg-white/[0.06] hover:bg-white/[0.12] border border-white/20 hover:border-[#38BDF8]/50 active:scale-[0.98] transition-all cursor-pointer w-fit group/btn"
                  >
                    <span>Join waitlist</span>
                    <span className="font-bold group-hover/btn:translate-x-1 transition-transform duration-200">→</span>
                  </button>
                </div>

                {/* Right Column: 3D Market Bubble Heatmap Visualization */}
                <div className="sm:col-span-6 relative pt-4 sm:pt-0">
                  
                  {/* Ambient Warm Amber/Gold Floor Glow */}
                  <div 
                    className="absolute -bottom-4 right-2 w-48 h-20 pointer-events-none"
                    style={{
                      background: 'radial-gradient(circle, rgba(56, 189, 248, 0.25) 0%, transparent 75%)',
                      filter: 'blur(22px)'
                    }}
                  />

                  {/* 3D Analytics Tablet Canvas */}
                  <div 
                    className="relative mx-auto max-w-[240px] sm:max-w-none"
                    style={{
                      perspective: '900px',
                      transformStyle: 'preserve-3d'
                    }}
                  >
                    
                    {/* Dark Tablet Device with Floating 3D Spherical Bubbles */}
                    <div 
                      className="bg-[#091122] rounded-2xl p-2.5 sm:p-3 border border-[#38BDF8]/35 shadow-[0_18px_38px_rgba(7,13,28,0.6),0_0_24px_rgba(56,189,248,0.12)] relative min-h-[175px] sm:min-h-[195px] overflow-hidden"
                      style={{
                        transform: 'rotateY(-11deg) rotateX(6deg)',
                        transformStyle: 'preserve-3d'
                      }}
                    >
                      {/* Grid Mesh Overlay */}
                      <div className="absolute inset-0 bg-fintech-grid opacity-20 pointer-events-none" />

                      {/* Top Header of Tablet */}
                      <div className="flex items-center justify-between pb-2 mb-2 border-b border-white/10 text-[10px] relative z-10">
                        <span className="font-bold text-white font-mono-num">Market Mood: Greed</span>
                        <span className="text-[#10B981] font-mono-num font-semibold">74/100</span>
                      </div>

                      {/* Cluster of 3D Glossy Spheres (Floating Bubbles) */}
                      <div className="relative h-32 sm:h-36 w-full flex items-center justify-center">
                        
                        {/* 1. Large Green 3D Sphere (BTC) */}
                        <div 
                          className="absolute right-10 top-1 w-16 h-16 sm:w-18 sm:h-18 rounded-full bubble-sphere-green flex flex-col items-center justify-center text-white text-center animate-bubble-1 cursor-pointer transition-transform hover:scale-110"
                        >
                          <span className="font-bold text-xs sm:text-sm drop-shadow-sm">BTC</span>
                          <span className="text-[10px] sm:text-[11px] font-mono-num font-semibold text-emerald-100">+4.8%</span>
                        </div>

                        {/* 2. Vibrant Cyan 3D Sphere (ETH) */}
                        <div 
                          className="absolute right-1 bottom-3 w-13 h-13 sm:w-15 sm:h-15 rounded-full bubble-sphere-cyan flex flex-col items-center justify-center text-white text-center animate-bubble-2 cursor-pointer transition-transform hover:scale-110"
                        >
                          <span className="font-bold text-[11px] sm:text-xs drop-shadow-sm">ETH</span>
                          <span className="text-[9.5px] sm:text-[10.5px] font-mono-num font-semibold text-sky-100">+3.2%</span>
                        </div>

                        {/* 3. Golden Amber 3D Sphere (SOL) */}
                        <div 
                          className="absolute left-16 bottom-1 w-11 h-11 sm:w-12 sm:h-12 rounded-full bubble-sphere-gold flex flex-col items-center justify-center text-[#17264D] text-center animate-bubble-3 cursor-pointer transition-transform hover:scale-110"
                        >
                          <span className="font-bold text-[10px] sm:text-[11px]">SOL</span>
                          <span className="text-[8.5px] sm:text-[9.5px] font-mono-num font-bold">+6.5%</span>
                        </div>

                        {/* 4. Small Purple 3D Sphere (AVAX) */}
                        <div 
                          className="absolute left-6 top-3 w-8 h-8 sm:w-9 sm:h-9 rounded-full bubble-sphere-purple flex flex-col items-center justify-center text-white text-center animate-bubble-1"
                        >
                          <span className="font-bold text-[8px] sm:text-[9px]">AVAX</span>
                        </div>

                        {/* 5. Tiny Cyan Sphere */}
                        <div 
                          className="absolute left-8 bottom-6 w-6 h-6 rounded-full bubble-sphere-cyan animate-bubble-2"
                        />

                        {/* 6. Tiny Coral Sphere */}
                        <div 
                          className="absolute left-1 top-7 w-5 h-5 rounded-full bubble-sphere-coral animate-bubble-3"
                        />

                      </div>

                      {/* Small Bottom Sector Indicator Row */}
                      <div className="flex items-center justify-between pt-1 border-t border-white/5 text-[9px] text-gray-400 font-mono-num relative z-10">
                        <span>Cluster: Top 100</span>
                        <span className="text-[#D1AD4F] font-semibold">Live Sentiment</span>
                      </div>

                    </div>

                  </div>

                </div>

              </div>
            </div>

          </div>

        </div>

        {/* 4. Numbers Band - 4 Glassmorphism Containers */}
        <div className="w-full">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4 lg:gap-5">
            {[
              {
                stat: STATS_BAND.stats[0],
                Icon: Users,
                iconClass: 'bg-[#38BDF8]/15 border-[#38BDF8]/30 text-[#38BDF8]',
              },
              {
                stat: STATS_BAND.stats[1],
                Icon: Box,
                iconClass: 'bg-[#D1AD4F]/15 border-[#D1AD4F]/30 text-[#F1D583]',
              },
              {
                stat: STATS_BAND.stats[2],
                Icon: Target,
                iconClass: 'bg-[#10B981]/15 border-[#10B981]/30 text-[#34D399]',
              },
              {
                stat: STATS_BAND.stats[3],
                Icon: Handshake,
                iconClass: 'bg-[#A78BFA]/15 border-[#A78BFA]/30 text-[#C4B5FD]',
              },
            ].map(({ stat, Icon, iconClass }) => (
              <div
                key={stat.id}
                className="bg-white/[0.06] backdrop-blur-xl rounded-2xl sm:rounded-[22px] border border-white/15 shadow-[0_12px_32px_-8px_rgba(7,13,28,0.45),inset_0_1px_0_0_rgba(255,255,255,0.12)] hover:bg-white/[0.09] hover:border-white/25 hover:-translate-y-0.5 transition-all duration-300 p-4 sm:p-5 lg:p-6 flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-3.5"
              >
                <div className={`w-11 h-11 rounded-xl border flex items-center justify-center flex-shrink-0 shadow-xs ${iconClass}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-display font-extrabold text-2xl sm:text-3xl text-white tracking-tight leading-none mb-1">
                    {stat.value}
                  </div>
                  <div className="text-xs sm:text-sm font-semibold text-slate-200">
                    {stat.label}
                  </div>
                  <div className="text-[11px] sm:text-xs text-slate-400 mt-0.5">
                    {stat.detail}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

    </section>
  );
}
