import React from 'react';
import { CheckCircle2, Play } from 'lucide-react';
import { HERO_CONTENT } from '../data/content';
import TradingDashboardPreview from './TradingDashboardPreview';
import MarketStrip from './MarketStrip';

export default function Hero({ onStartFree }) {
  return (
    <section className="relative min-h-[calc(100vh-68px)] flex flex-col justify-between bg-[#F7F8FC] overflow-hidden bg-fintech-grid pt-2 sm:pt-4 pb-2 sm:pb-3">
      
      {/* 1. Atmospheric Ambient Lighting Blooms */}
      {/* Warm Champagne Gold Halo blooming behind the 3D terminal */}
      <div 
        className="absolute top-1/3 right-[10%] w-[580px] h-[480px] pointer-events-none z-0"
        style={{
          background: 'radial-gradient(circle, rgba(209, 173, 79, 0.14) 0%, rgba(209, 173, 79, 0.04) 50%, transparent 75%)',
          filter: 'blur(30px)'
        }}
      />

      {/* Soft Cool Slate Light Bloom behind the Left Headline */}
      <div 
        className="absolute top-12 left-6 w-[500px] h-[450px] pointer-events-none z-0"
        style={{
          background: 'radial-gradient(circle, rgba(235, 242, 252, 0.8) 0%, rgba(240, 245, 253, 0.4) 60%, transparent 80%)',
          filter: 'blur(40px)'
        }}
      />

      {/* 2. Sophisticated Diagonal Architectural Geometry (Light Blue-Grey & Soft Lines) */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <svg
          className="w-full h-full"
          viewBox="0 0 1440 850"
          preserveAspectRatio="none"
          fill="none"
        >
          {/* Subtle light blue-grey primary diagonal architectural facet */}
          <path
            d="M 260 0 L 890 850 L 740 850 L 110 0 Z"
            fill="rgba(235, 241, 250, 0.55)"
          />

          {/* Secondary architectural facet line */}
          <line
            x1="310"
            y1="0"
            x2="940"
            y2="850"
            stroke="rgba(210, 222, 240, 0.5)"
            strokeWidth="1.2"
          />

          {/* Tertiary delicate hairline */}
          <line
            x1="335"
            y1="0"
            x2="965"
            y2="850"
            stroke="rgba(210, 222, 240, 0.25)"
            strokeWidth="1"
            strokeDasharray="6 6"
          />

          {/* Upper right faint diagonal band */}
          <path
            d="M 960 0 L 1440 480 L 1440 200 L 1240 0 Z"
            fill="rgba(240, 245, 253, 0.6)"
          />

          {/* Fine subtle crosshair coordinate points (+) like Bloomberg/TradingView */}
          <g stroke="rgba(23, 38, 77, 0.15)" strokeWidth="1">
            <path d="M 220 145 L 230 145 M 225 140 L 225 150" />
            <path d="M 680 120 L 690 120 M 685 115 L 685 125" />
            <path d="M 620 460 L 630 460 M 625 455 L 625 465" />
            <path d="M 1180 620 L 1190 620 M 1185 615 L 1185 625" />
          </g>
        </svg>
      </div>

      {/* 3. Top-Right Corner Navy & Luxury Gold Geometric Decoration */}
      <div className="absolute top-0 right-0 w-32 sm:w-96 h-32 sm:h-96 pointer-events-none z-0 overflow-hidden">
        <svg viewBox="0 0 380 380" className="w-full h-full" fill="none">
          <defs>
            <linearGradient id="goldGradientTR" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FDE68A" />
              <stop offset="35%" stopColor="#D1AD4F" />
              <stop offset="70%" stopColor="#C9A84C" />
              <stop offset="100%" stopColor="#997724" />
            </linearGradient>
          </defs>
          {/* Deep Navy Diagonal Wedge */}
          <path d="M 380 0 L 140 0 L 380 240 Z" fill="#17264D" />
          {/* Inner Navy Facet Depth */}
          <path d="M 380 0 L 195 0 L 380 185 Z" fill="#101932" />
          {/* Polished Primary Gold Accent Line */}
          <line x1="135" y1="0" x2="380" y2="245" stroke="url(#goldGradientTR)" strokeWidth="6" strokeLinecap="round" />
          {/* Secondary Delicate Gold Hairline */}
          <line x1="105" y1="0" x2="380" y2="275" stroke="rgba(209, 173, 79, 0.45)" strokeWidth="1.5" strokeDasharray="6 4" />
        </svg>
      </div>

      {/* 4. Bottom-Left Corner Navy & Luxury Gold Geometric Decoration */}
      <div className="absolute bottom-0 left-0 w-44 sm:w-[440px] h-40 sm:h-[360px] pointer-events-none z-0 overflow-hidden">
        <svg viewBox="0 0 440 360" className="w-full h-full" fill="none">
          <defs>
            <linearGradient id="goldGradientBL" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FDE68A" />
              <stop offset="35%" stopColor="#D1AD4F" />
              <stop offset="70%" stopColor="#C9A84C" />
              <stop offset="100%" stopColor="#997724" />
            </linearGradient>
          </defs>
          {/* Deep Navy Diagonal Polygon */}
          <path d="M 0 130 L 340 360 L 0 360 Z" fill="#17264D" />
          {/* Inner Navy Facet Depth */}
          <path d="M 0 200 L 255 360 L 0 360 Z" fill="#0E162B" />
          {/* Polished Primary Gold Accent Line */}
          <line x1="0" y1="126" x2="344" y2="360" stroke="url(#goldGradientBL)" strokeWidth="6" strokeLinecap="round" />
          {/* Secondary Delicate Gold Hairline */}
          <line x1="0" y1="96" x2="380" y2="360" stroke="rgba(209, 173, 79, 0.45)" strokeWidth="1.5" strokeDasharray="6 4" />
        </svg>
      </div>

      {/* 5. Elegant Low-Opacity Vector Candlestick Graphics Around Hero Background */}
      {/* Candlestick Cluster Left (Behind Headline) */}
      <div className="absolute left-3 sm:left-8 top-18 bottom-24 w-44 pointer-events-none opacity-[0.065] select-none z-0 flex items-center justify-between">
        {/* Candle 1 */}
        <div className="flex flex-col items-center h-48 justify-center">
          <div className="w-[1.5px] h-12 bg-[#17264D]" />
          <div className="w-4 h-24 bg-[#17264D] rounded-xs" />
          <div className="w-[1.5px] h-12 bg-[#17264D]" />
        </div>
        {/* Candle 2 (Tall Bull) */}
        <div className="flex flex-col items-center h-64 justify-center">
          <div className="w-[1.5px] h-14 bg-[#17264D]" />
          <div className="w-4.5 h-32 bg-[#17264D] rounded-xs" />
          <div className="w-[1.5px] h-14 bg-[#17264D]" />
        </div>
        {/* Candle 3 */}
        <div className="flex flex-col items-center h-52 justify-center">
          <div className="w-[1.5px] h-12 bg-[#17264D]" />
          <div className="w-4 h-24 bg-[#17264D] rounded-xs" />
          <div className="w-[1.5px] h-12 bg-[#17264D]" />
        </div>
        {/* Candle 4 */}
        <div className="flex flex-col items-center h-40 justify-center">
          <div className="w-[1.5px] h-10 bg-[#17264D]" />
          <div className="w-4 h-18 bg-[#17264D] rounded-xs" />
          <div className="w-[1.5px] h-10 bg-[#17264D]" />
        </div>
      </div>

      {/* Candlestick Cluster Center (Between headline and dashboard) */}
      <div className="absolute left-[44%] top-16 w-20 pointer-events-none opacity-[0.05] select-none z-0 hidden lg:flex items-center justify-between">
        <div className="flex flex-col items-center h-36 justify-center">
          <div className="w-[1px] h-8 bg-[#17264D]" />
          <div className="w-3.5 h-18 bg-[#17264D] rounded-xs" />
          <div className="w-[1px] h-8 bg-[#17264D]" />
        </div>
        <div className="flex flex-col items-center h-48 justify-center">
          <div className="w-[1px] h-10 bg-[#17264D]" />
          <div className="w-3.5 h-24 bg-[#17264D] rounded-xs" />
          <div className="w-[1px] h-10 bg-[#17264D]" />
        </div>
      </div>

      {/* Candlestick Cluster Right (Behind Dashboard) */}
      <div className="absolute right-6 sm:right-14 top-14 bottom-18 w-44 pointer-events-none opacity-[0.06] select-none z-0 flex items-center justify-between">
        <div className="flex flex-col items-center h-56 justify-center">
          <div className="w-[1.5px] h-12 bg-[#17264D]" />
          <div className="w-4.5 h-28 bg-[#17264D] rounded-xs" />
          <div className="w-[1.5px] h-12 bg-[#17264D]" />
        </div>
        <div className="flex flex-col items-center h-44 justify-center">
          <div className="w-[1.5px] h-10 bg-[#17264D]" />
          <div className="w-4 h-22 bg-[#17264D] rounded-xs" />
          <div className="w-[1.5px] h-10 bg-[#17264D]" />
        </div>
        <div className="flex flex-col items-center h-60 justify-center">
          <div className="w-[1.5px] h-14 bg-[#17264D]" />
          <div className="w-4.5 h-30 bg-[#17264D] rounded-xs" />
          <div className="w-[1.5px] h-14 bg-[#17264D]" />
        </div>
      </div>

      {/* 6. Main Hero Two-Column Layout */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full flex-1 flex flex-col justify-center my-auto py-2 sm:py-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          
          {/* Left Column Content */}
          <div className="lg:col-span-5 xl:col-span-5 flex flex-col items-start text-left">
            
            {/* Badge Pill with Glowing Gold Dot */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/95 backdrop-blur-md border border-gray-200/90 shadow-[0_2px_8px_rgba(23,38,77,0.04)] text-xs font-semibold text-[#17264D] mb-2.5 sm:mb-3.5 hover:border-[#D1AD4F]/40 transition-colors">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#D1AD4F] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#D1AD4F]" />
              </span>
              <span>{HERO_CONTENT.badge}</span>
            </div>

            {/* Headline with exact 3-line composition and Metallic Gold "you." */}
            <h1 className="font-display text-[1.95rem] xs:text-3.5xl sm:text-4.5xl lg:text-[2.65rem] xl:text-[3.1rem] font-extrabold text-[#17264D] tracking-tight leading-[1.08] mb-2.5 sm:mb-3.5 drop-shadow-xs">
              <span className="block sm:whitespace-nowrap">The market doesn't</span>
              <span className="block sm:whitespace-nowrap">wait. Neither should</span>
              <span className="block text-gold-gradient">you.</span>
            </h1>

            {/* Description */}
            <p className="text-sm sm:text-[15.5px] lg:text-[16px] text-[#63718B] leading-relaxed mb-3.5 sm:mb-5 max-w-[460px] font-normal">
              {HERO_CONTENT.subheading}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3 w-full sm:w-auto mb-3 sm:mb-4">
              {/* Primary: Start for free → */}
              <button
                onClick={onStartFree}
                className="inline-flex items-center justify-center gap-2 px-6 py-2.5 sm:py-3 rounded-xl font-semibold text-white bg-[#17264D] hover:bg-[#0f1a36] active:scale-[0.98] transition-all shadow-[0_4px_16px_rgba(23,38,77,0.22)] hover:shadow-[0_6px_20px_rgba(23,38,77,0.28)] border border-[#17264D] text-sm sm:text-base group cursor-pointer"
              >
                <span>{HERO_CONTENT.primaryCTA}</span>
                <span className="text-[#D1AD4F] font-bold group-hover:translate-x-1 transition-transform">→</span>
              </button>

              {/* Secondary: ▶ See how it works */}
              <a
                href="#how-it-works"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 sm:py-3 rounded-xl font-semibold text-[#17264D] bg-white hover:bg-gray-50/90 active:scale-[0.98] transition-all border border-gray-200/90 shadow-[0_2px_8px_rgba(23,38,77,0.04)] text-sm sm:text-base group"
              >
                <div className="w-4.5 h-4.5 rounded-full border border-[#17264D]/20 flex items-center justify-center group-hover:border-[#D1AD4F] transition-colors">
                  <Play className="w-2 h-2 fill-[#17264D] text-[#17264D] ml-0.5 group-hover:fill-[#D1AD4F] group-hover:text-[#D1AD4F] transition-colors" />
                </div>
                <span>{HERO_CONTENT.secondaryCTA}</span>
              </a>
            </div>

            {/* Small text verification with gold checkmark */}
            <div className="flex items-center gap-1.5 text-xs text-[#63718B]">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#D1AD4F] flex-shrink-0" />
              <span>{HERO_CONTENT.smallText}</span>
            </div>

          </div>

          {/* Right Column: 3D Hardware Trading Dashboard & Floating Cards */}
          <div className="lg:col-span-7 xl:col-span-7 w-full pt-1 lg:pt-0">
            <TradingDashboardPreview />
          </div>

        </div>
      </div>

      {/* 7. Bottom Crypto / Forex Asset Strip with Thin Divider (Pinned to bottom of Hero) */}
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pt-2 sm:pt-2.5 border-t border-gray-200/60 mt-auto">
        <MarketStrip />
      </div>

    </section>
  );
}
