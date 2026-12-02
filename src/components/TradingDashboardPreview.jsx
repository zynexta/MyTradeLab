import React, { useState } from 'react';
import {
  TrendingUp,
  Bell,
  Trophy,
  Home,
  Activity,
  Layers,
  Shield,
  Settings,
} from 'lucide-react';
import { SAMPLE_DASHBOARD_DATA } from '../data/content';

export default function TradingDashboardPreview() {
  const [selectedAsset, setSelectedAsset] = useState('BTC');
  const [selectedTimeframe, setSelectedTimeframe] = useState('1D');

  return (
    <div className="relative w-full max-w-xl lg:max-w-none mx-auto px-1.5 sm:px-0 terminal-perspective select-none">
      
      {/* Main 3D Tilted Hardware Terminal (Both 3D Floating Cards and Tablet Display in Same 3D Scene) */}
      <div className="relative z-10 terminal-3d-tilt">
        
        {/* 3 Floating Statistic Cards Tilted in 3D Perspective Above the Dashboard (Always 1 Row of 3 Cards) */}
        <div 
          className="relative z-30 grid grid-cols-3 gap-1.5 xs:gap-2 sm:gap-3 lg:gap-3.5 mb-[-12px] xs:mb-[-16px] sm:mb-[-28px] lg:mb-[-32px] px-1 sm:px-4 lg:px-5 pointer-events-auto"
        >
          
          {/* Card 1: Portfolio value */}
          <div className="bg-white/75 backdrop-blur-xl rounded-lg xs:rounded-xl sm:rounded-xl p-1.5 xs:p-2.5 sm:p-3.5 lg:p-4 border border-white/90 floating-card-shadow relative overflow-hidden animate-float-card-1 transition-all duration-300 group">
            {/* Subtle green left accent bar */}
            <div className="absolute left-0 top-1.5 xs:top-2 sm:top-2.5 bottom-1.5 xs:bottom-2 sm:bottom-2.5 w-0.5 sm:w-1 rounded-r-full bg-[#10B981]" />
            
            <div className="flex items-center justify-between mb-0.5 sm:mb-1 pl-1">
              <div className="flex items-center gap-1 sm:gap-1.5 min-w-0">
                <div className="w-3.5 h-3.5 sm:w-4.5 sm:h-4.5 rounded bg-emerald-50 flex items-center justify-center text-[#10B981] group-hover:scale-105 transition-transform flex-shrink-0">
                  <TrendingUp className="w-2 h-2 xs:w-2.5 xs:h-2.5 sm:w-3 sm:h-3" />
                </div>
                <span className="text-[7.5px] xs:text-[9.5px] sm:text-xs font-semibold text-[#475569] whitespace-nowrap tracking-tight leading-tight">
                  Portfolio value
                </span>
              </div>
            </div>

            <div className="pl-1 flex items-baseline justify-between">
              <div className="min-w-0">
                <div className="text-xs xs:text-sm sm:text-lg lg:text-[20px] font-extrabold font-display text-[#0f172a] tracking-tight leading-tight truncate">
                  ₹2,84,500
                </div>
                <div className="mt-0.5 flex items-center gap-0.5 sm:gap-1 text-[8px] xs:text-[9.5px] sm:text-[11px] lg:text-xs font-bold text-emerald-600 whitespace-nowrap">
                  <span>↗</span>
                  <span>+3.2% today</span>
                </div>
              </div>
              {/* Miniature decorative sparkline SVG */}
              <div className="hidden lg:block opacity-75">
                <svg width="36" height="18" viewBox="0 0 42 20" fill="none">
                  <path
                    d="M1 18 L9 13 L17 15 L25 8 L33 11 L41 2"
                    stroke="#10B981"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </div>
          </div>

          {/* Card 2: Active signals */}
          <div className="bg-white/75 backdrop-blur-xl rounded-lg xs:rounded-xl sm:rounded-xl p-1.5 xs:p-2.5 sm:p-3.5 lg:p-4 border border-white/90 floating-card-shadow relative overflow-hidden animate-float-card-2 transition-all duration-300 group">
            {/* Subtle blue left accent bar */}
            <div className="absolute left-0 top-1.5 xs:top-2 sm:top-2.5 bottom-1.5 xs:bottom-2 sm:bottom-2.5 w-0.5 sm:w-1 rounded-r-full bg-[#2563EB]" />

            <div className="flex items-center gap-1 sm:gap-1.5 mb-0.5 sm:mb-1 pl-1 min-w-0">
              <div className="w-3.5 h-3.5 sm:w-4.5 sm:h-4.5 rounded bg-blue-50 flex items-center justify-center text-[#2563EB] group-hover:scale-105 transition-transform flex-shrink-0">
                <Bell className="w-2 h-2 xs:w-2.5 xs:h-2.5 sm:w-3 sm:h-3" />
              </div>
              <span className="text-[7.5px] xs:text-[9.5px] sm:text-xs font-semibold text-[#475569] whitespace-nowrap tracking-tight leading-tight">
                Active signals
              </span>
            </div>

            <div className="pl-1 min-w-0">
              <div className="text-xs xs:text-sm sm:text-lg lg:text-[20px] font-extrabold font-display text-[#0f172a] tracking-tight leading-tight">
                12
              </div>
              <div className="mt-0.5 flex items-center gap-1 text-[8px] xs:text-[9.5px] sm:text-[11px] lg:text-xs font-bold text-sky-600 whitespace-nowrap">
                <span className="w-1.5 h-1.5 rounded-full bg-sky-500 animate-pulse flex-shrink-0" />
                <span>3 new</span>
              </div>
            </div>
          </div>

          {/* Card 3: Win rate */}
          <div className="bg-white/75 backdrop-blur-xl rounded-lg xs:rounded-xl sm:rounded-xl p-1.5 xs:p-2.5 sm:p-3.5 lg:p-4 border border-white/90 floating-card-shadow relative overflow-hidden animate-float-card-3 transition-all duration-300 group">
            {/* Subtle gold left accent bar */}
            <div className="absolute left-0 top-1.5 xs:top-2 sm:top-2.5 bottom-1.5 xs:bottom-2 sm:bottom-2.5 w-0.5 sm:w-1 rounded-r-full bg-[#D1AD4F]" />

            <div className="flex items-center gap-1 sm:gap-1.5 mb-0.5 sm:mb-1 pl-1 min-w-0">
              <div className="w-3.5 h-3.5 sm:w-4.5 sm:h-4.5 rounded bg-amber-50 flex items-center justify-center text-[#D1AD4F] group-hover:scale-105 transition-transform flex-shrink-0">
                <Trophy className="w-2 h-2 xs:w-2.5 xs:h-2.5 sm:w-3 sm:h-3" />
              </div>
              <span className="text-[7.5px] xs:text-[9.5px] sm:text-xs font-semibold text-[#475569] whitespace-nowrap tracking-tight leading-tight">
                Win rate
              </span>
            </div>

            <div className="pl-1 min-w-0">
              <div className="text-xs xs:text-sm sm:text-lg lg:text-[20px] font-extrabold font-display text-[#0f172a] tracking-tight leading-tight">
                68%
              </div>
              <div className="mt-0.5 text-[8px] xs:text-[9.5px] sm:text-[11px] lg:text-xs font-semibold text-slate-500 whitespace-nowrap truncate">
                Last 30 days
              </div>
            </div>
          </div>

        </div>

        {/* Terminal Outer Hardware Chassis (Aluminum / Chamfered Hardware Frame) */}
        <div className="terminal-device-chassis relative">
          
          {/* Tablet Front Camera / Ambient Sensor Notch */}
          <div className="absolute top-1 sm:top-1.5 left-1/2 -translate-x-1/2 w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#1e293b] border border-white/30 z-30 pointer-events-none shadow-inner" />
          
          <div className="bg-[#0A1224] rounded-[9px] sm:rounded-[10px] overflow-hidden border border-white/10 flex relative">
            
            {/* Subtle Screen Glass Glare Sheen Overlay */}
            <div className="absolute inset-0 chassis-glass-glare pointer-events-none z-20" />

            {/* Left Vertical Navigation Sidebar */}
            <div className="w-7.5 xs:w-8.5 sm:w-12 lg:w-14 bg-[#080E1B] border-r border-white/10 flex flex-col items-center py-1 sm:py-2.5 lg:py-3.5 justify-between flex-shrink-0 relative z-10">
              {/* Logo Monogram */}
              <div className="w-5.5 h-5.5 sm:w-7 sm:h-7 lg:w-8 lg:h-8 rounded-md sm:rounded-lg bg-white/5 border border-white/10 flex items-center justify-center p-0.5 shadow-xs">
                <img
                  src="/assets/mtl-monogram-white.png"
                  alt="MyTradeLab"
                  className="w-3 h-3 sm:w-4 sm:h-4 lg:w-4.5 lg:h-4.5 object-contain"
                />
              </div>

              {/* Navigation Icons */}
              <div className="flex flex-col items-center gap-1 sm:gap-2.5 lg:gap-3.5 text-gray-400">
                <button
                  className="p-1 rounded-md text-white bg-white/10 hover:text-white transition-colors"
                  aria-label="Home"
                >
                  <Home className="w-3.5 h-3.5" />
                </button>
                <button
                  className="p-1 rounded-md text-[#D1AD4F] bg-[#D1AD4F]/10 hover:text-[#D1AD4F] transition-colors border border-[#D1AD4F]/30"
                  aria-label="Trading Activity"
                >
                  <Activity className="w-3.5 h-3.5 text-[#D1AD4F]" />
                </button>
                <button
                  className="p-1 rounded-md text-gray-400 hover:text-white transition-colors"
                  aria-label="Exchange"
                >
                  <Layers className="w-3.5 h-3.5" />
                </button>
                <button
                  className="p-1 rounded-md text-gray-400 hover:text-white transition-colors"
                  aria-label="Security"
                >
                  <Shield className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Bottom Settings Icon */}
              <button
                className="p-1 rounded-md text-gray-500 hover:text-white transition-colors"
                aria-label="Settings"
              >
                <Settings className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Terminal Main Display Area */}
            <div className="flex-1 flex flex-col min-w-0 relative z-10">
              
              {/* Top Controls Bar: Asset Selector & Timeframes */}
              <div className="px-2 sm:px-3 lg:px-4 py-1.5 sm:py-2 lg:py-2.5 bg-[#0C1527] border-b border-white/10 flex items-center justify-between gap-1 sm:gap-2">
                {/* Asset Tabs */}
                <div className="flex items-center gap-1.5 xs:gap-2 sm:gap-3 text-xs font-bold">
                  {['BTC', 'ETH', 'EUR', 'NIFTY'].map((asset) => (
                    <button
                      key={asset}
                      onClick={() => setSelectedAsset(asset)}
                      className={`relative py-0.5 transition-colors cursor-pointer text-[10px] sm:text-xs font-bold ${
                        selectedAsset === asset
                          ? 'text-white'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      {asset}
                      {selectedAsset === asset && (
                        <span className="absolute -bottom-1 left-0 right-0 h-[2px] bg-[#D1AD4F] rounded-full shadow-[0_0_8px_rgba(209,173,79,0.8)]" />
                      )}
                    </button>
                  ))}
                </div>

                {/* Timeframe Pills */}
                <div className="flex items-center gap-0.5 bg-[#131E33] p-0.5 rounded-md border border-white/10 text-[9.5px] sm:text-[11px] font-semibold">
                  {['1D', '1W', '1M', '3M', '1Y'].map((tf) => (
                    <button
                      key={tf}
                      onClick={() => setSelectedTimeframe(tf)}
                      className={`px-1 sm:px-2 py-0.5 rounded font-bold transition-all cursor-pointer ${
                        selectedTimeframe === tf
                          ? 'bg-white text-[#17264D] shadow-xs'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      {tf}
                    </button>
                  ))}
                </div>
              </div>

              {/* Financial Candlestick Chart Area */}
              <div className="relative p-1.5 sm:p-2.5 lg:p-3.5 bg-[#080F1E] flex-1 min-h-[115px] sm:min-h-[185px] lg:min-h-[250px] xl:min-h-[275px] overflow-hidden">
                
                {/* SVG Financial Chart */}
                <svg
                  className="w-full h-24 sm:h-38 lg:h-52 xl:h-58 overflow-visible"
                  viewBox="0 0 540 190"
                  preserveAspectRatio="none"
                >
                  <defs>
                    <linearGradient id="chartWaveGlow3" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#D1AD4F" stopOpacity="0.22" />
                      <stop offset="60%" stopColor="#D1AD4F" stopOpacity="0.04" />
                      <stop offset="100%" stopColor="#D1AD4F" stopOpacity="0" />
                    </linearGradient>
                    <filter id="goldGlowFilter" x="-10%" y="-10%" width="120%" height="120%">
                      <feDropShadow dx="0" dy="0" stdDeviation="1.5" floodColor="#D1AD4F" floodOpacity="0.6" />
                    </filter>
                  </defs>

                  {/* Horizontal Fine Grid Lines with price reference values */}
                  <line x1="0" y1="35" x2="500" y2="35" stroke="rgba(255,255,255,0.06)" strokeDasharray="3 3" />
                  <line x1="0" y1="75" x2="500" y2="75" stroke="rgba(255,255,255,0.06)" strokeDasharray="3 3" />
                  <line x1="0" y1="115" x2="500" y2="115" stroke="rgba(255,255,255,0.06)" strokeDasharray="3 3" />
                  <line x1="0" y1="155" x2="500" y2="155" stroke="rgba(255,255,255,0.06)" strokeDasharray="3 3" />

                  {/* Right Price Axis Legend */}
                  <text x="506" y="38" fill="rgba(255,255,255,0.7)" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono">95.2k</text>
                  <text x="506" y="78" fill="rgba(255,255,255,0.7)" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono">94.4k</text>
                  <text x="506" y="118" fill="rgba(255,255,255,0.7)" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono">93.6k</text>
                  <text x="506" y="158" fill="rgba(255,255,255,0.7)" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono">92.8k</text>

                  {/* Vertical Subtle Grid Lines */}
                  <line x1="95" y1="10" x2="95" y2="175" stroke="rgba(255,255,255,0.03)" />
                  <line x1="205" y1="10" x2="205" y2="175" stroke="rgba(255,255,255,0.03)" />
                  <line x1="315" y1="10" x2="315" y2="175" stroke="rgba(255,255,255,0.03)" />
                  <line x1="425" y1="10" x2="425" y2="175" stroke="rgba(255,255,255,0.03)" />

                  {/* Area Fill under Fast EMA curve */}
                  <path
                    d="M 15 125 C 60 120, 100 135, 140 110 C 180 85, 210 115, 250 85 C 290 55, 330 95, 370 70 C 410 45, 440 60, 480 32 L 480 170 L 15 170 Z"
                    fill="url(#chartWaveGlow3)"
                  />

                  {/* Slow Moving Average Line (Cyan/Blue) */}
                  <path
                    d="M 15 138 C 70 135, 130 128, 190 105 C 250 82, 310 90, 370 78 C 420 68, 450 55, 485 46"
                    fill="none"
                    stroke="#38BDF8"
                    strokeWidth="1.8"
                    strokeOpacity="0.9"
                  />

                  {/* Fast Moving Average Line (Glowing Gold) */}
                  <path
                    d="M 15 125 C 60 120, 100 135, 140 110 C 180 85, 210 115, 250 85 C 290 55, 330 95, 370 70 C 410 45, 440 60, 480 32"
                    fill="none"
                    stroke="#D1AD4F"
                    strokeWidth="2.4"
                    filter="url(#goldGlowFilter)"
                  />

                  {/* Full Japanese Candlestick Wave with Wicks & Bodies */}
                  {/* Candle 1 (Green) */}
                  <line x1="28" y1="116" x2="28" y2="136" stroke="#22C55E" strokeWidth="1.2" />
                  <rect x="25" y="121" width="6" height="10" fill="#22C55E" rx="0.5" />

                  {/* Candle 2 (Green) */}
                  <line x1="48" y1="110" x2="48" y2="132" stroke="#22C55E" strokeWidth="1.2" />
                  <rect x="45" y="115" width="6" height="12" fill="#22C55E" rx="0.5" />

                  {/* Candle 3 (Red) */}
                  <line x1="68" y1="118" x2="68" y2="138" stroke="#EF4444" strokeWidth="1.2" />
                  <rect x="65" y="122" width="6" height="11" fill="#EF4444" rx="0.5" />

                  {/* Candle 4 (Red) */}
                  <line x1="88" y1="124" x2="88" y2="144" stroke="#EF4444" strokeWidth="1.2" />
                  <rect x="85" y="127" width="6" height="12" fill="#EF4444" rx="0.5" />

                  {/* Candle 5 (Green) */}
                  <line x1="108" y1="114" x2="108" y2="138" stroke="#22C55E" strokeWidth="1.2" />
                  <rect x="105" y="118" width="6" height="14" fill="#22C55E" rx="0.5" />

                  {/* Candle 6 (Green Surge) */}
                  <line x1="128" y1="92" x2="128" y2="124" stroke="#22C55E" strokeWidth="1.2" />
                  <rect x="125" y="98" width="6" height="20" fill="#22C55E" rx="0.5" />

                  {/* Candle 7 (Green) */}
                  <line x1="148" y1="78" x2="148" y2="110" stroke="#22C55E" strokeWidth="1.2" />
                  <rect x="145" y="84" width="6" height="20" fill="#22C55E" rx="0.5" />

                  {/* Candle 8 (Red) */}
                  <line x1="168" y1="86" x2="168" y2="114" stroke="#EF4444" strokeWidth="1.2" />
                  <rect x="165" y="92" width="6" height="15" fill="#EF4444" rx="0.5" />

                  {/* Candle 9 (Red) */}
                  <line x1="188" y1="96" x2="188" y2="122" stroke="#EF4444" strokeWidth="1.2" />
                  <rect x="185" y="102" width="6" height="14" fill="#EF4444" rx="0.5" />

                  {/* Candle 10 (Green Bounce) */}
                  <line x1="208" y1="86" x2="208" y2="116" stroke="#22C55E" strokeWidth="1.2" />
                  <rect x="205" y="92" width="6" height="18" fill="#22C55E" rx="0.5" />

                  {/* Candle 11 (Green) */}
                  <line x1="228" y1="72" x2="228" y2="100" stroke="#22C55E" strokeWidth="1.2" />
                  <rect x="225" y="78" width="6" height="18" fill="#22C55E" rx="0.5" />

                  {/* Candle 12 (Red Pullback) */}
                  <line x1="248" y1="80" x2="248" y2="108" stroke="#EF4444" strokeWidth="1.2" />
                  <rect x="245" y="86" width="6" height="15" fill="#EF4444" rx="0.5" />

                  {/* Candle 13 (Red) */}
                  <line x1="268" y1="92" x2="268" y2="120" stroke="#EF4444" strokeWidth="1.2" />
                  <rect x="265" y="98" width="6" height="16" fill="#EF4444" rx="0.5" />

                  {/* Candle 14 (Red) */}
                  <line x1="288" y1="102" x2="288" y2="128" stroke="#EF4444" strokeWidth="1.2" />
                  <rect x="285" y="106" width="6" height="15" fill="#EF4444" rx="0.5" />

                  {/* Candle 15 (Green Reversal) */}
                  <line x1="308" y1="86" x2="308" y2="118" stroke="#22C55E" strokeWidth="1.2" />
                  <rect x="305" y="92" width="6" height="20" fill="#22C55E" rx="0.5" />

                  {/* Candle 16 (Green) */}
                  <line x1="328" y1="70" x2="328" y2="102" stroke="#22C55E" strokeWidth="1.2" />
                  <rect x="325" y="76" width="6" height="20" fill="#22C55E" rx="0.5" />

                  {/* Candle 17 (Green Surge) */}
                  <line x1="348" y1="58" x2="348" y2="90" stroke="#22C55E" strokeWidth="1.2" />
                  <rect x="345" y="64" width="6" height="20" fill="#22C55E" rx="0.5" />

                  {/* Candle 18 (Red Dip) */}
                  <line x1="368" y1="64" x2="368" y2="90" stroke="#EF4444" strokeWidth="1.2" />
                  <rect x="365" y="70" width="6" height="13" fill="#EF4444" rx="0.5" />

                  {/* Candle 19 (Green Continuation) */}
                  <line x1="388" y1="50" x2="388" y2="80" stroke="#22C55E" strokeWidth="1.2" />
                  <rect x="385" y="55" width="6" height="19" fill="#22C55E" rx="0.5" />

                  {/* Candle 20 (Green) */}
                  <line x1="408" y1="40" x2="408" y2="68" stroke="#22C55E" strokeWidth="1.2" />
                  <rect x="405" y="45" width="6" height="18" fill="#22C55E" rx="0.5" />

                  {/* Candle 21 (Green) */}
                  <line x1="428" y1="34" x2="428" y2="62" stroke="#22C55E" strokeWidth="1.2" />
                  <rect x="425" y="38" width="6" height="18" fill="#22C55E" rx="0.5" />

                  {/* Candle 22 (Green Breakout Peak) */}
                  <line x1="448" y1="26" x2="448" y2="54" stroke="#22C55E" strokeWidth="1.2" />
                  <rect x="445" y="30" width="6" height="18" fill="#22C55E" rx="0.5" />

                  {/* Candle 23 (Latest active candle) */}
                  <line x1="468" y1="22" x2="468" y2="50" stroke="#22C55E" strokeWidth="1.2" />
                  <rect x="465" y="25" width="6" height="18" fill="#22C55E" rx="0.5" />

                  {/* Volume Histogram Bars at Bottom */}
                  {[
                    { x: 25, h: 14, green: true },
                    { x: 45, h: 18, green: true },
                    { x: 65, h: 12, green: false },
                    { x: 85, h: 16, green: false },
                    { x: 105, h: 20, green: true },
                    { x: 125, h: 28, green: true },
                    { x: 145, h: 24, green: true },
                    { x: 165, h: 16, green: false },
                    { x: 185, h: 14, green: false },
                    { x: 205, h: 22, green: true },
                    { x: 225, h: 26, green: true },
                    { x: 245, h: 17, green: false },
                    { x: 265, h: 20, green: false },
                    { x: 285, h: 16, green: false },
                    { x: 305, h: 24, green: true },
                    { x: 325, h: 27, green: true },
                    { x: 345, h: 30, green: true },
                    { x: 365, h: 17, green: false },
                    { x: 385, h: 26, green: true },
                    { x: 405, h: 31, green: true },
                    { x: 425, h: 34, green: true },
                    { x: 445, h: 37, green: true },
                    { x: 465, h: 40, green: true },
                  ].map((bar, i) => (
                    <rect
                      key={i}
                      x={bar.x}
                      y={170 - bar.h}
                      width="6"
                      height={bar.h}
                      fill={bar.green ? '#10B981' : '#EF4444'}
                      opacity={bar.green ? '0.45' : '0.35'}
                      rx="0.5"
                    />
                  ))}
                </svg>

                {/* Callout Price Tag Badge on Chart (Matching Reference) */}
                <div className="absolute top-2.5 sm:top-5 right-9 sm:right-7 flex items-center gap-1.5 bg-[#10B981] text-white px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-md text-[10.5px] sm:text-[13px] font-mono-num font-bold shadow-md border border-emerald-400/40">
                  <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                  <span>$94,480.20</span>
                </div>

                {/* Sample data label at bottom-right */}
                <div className="absolute bottom-1.5 sm:bottom-2 right-2.5 sm:right-3">
                  <span className="text-[9px] sm:text-[11px] font-semibold text-slate-200 bg-[#0C1527] border border-white/20 px-1.5 sm:px-2 py-0.5 rounded-md shadow-xs">
                    Sample data
                  </span>
                </div>

              </div>

              {/* Bottom Technical Indicators Strip */}
              <div className="px-2 sm:px-3 py-1.5 sm:py-2 lg:py-2.5 bg-[#0C1527] border-t border-white/10 flex items-center justify-between text-xs text-slate-200 gap-1.5 sm:gap-2">
                <div className="flex items-center gap-2 sm:gap-2.5 lg:gap-3 font-mono-num text-[10px] sm:text-[11px] font-semibold whitespace-nowrap">
                  <span className="text-slate-100">
                    RSI (14): 62.4 <span className="text-emerald-400 font-bold">[Bullish]</span>
                  </span>
                  <span className="text-slate-300 hidden sm:inline">
                    MACD: Bullish Crossover
                  </span>
                  <span className="text-slate-300 hidden md:inline">
                    EMA 20/50: Golden Cross
                  </span>
                </div>

                {/* Gold Confidence Badge */}
                <div className="text-[9.5px] sm:text-[11px] font-bold text-[#FDE047] bg-[#D1AD4F]/20 px-1.5 sm:px-2 py-0.5 rounded border border-[#D1AD4F]/40 shadow-xs whitespace-nowrap">
                  Confidence 94%
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>

      {/* Realistic Multi-Stop Ambient Floor Shadow underneath Terminal */}
      <div className="w-[88%] h-10 mx-auto -mt-4 terminal-ground-shadow rounded-full pointer-events-none" />

    </div>
  );
}
