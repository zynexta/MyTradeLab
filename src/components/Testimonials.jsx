import React from 'react';
import { Star, CheckCircle2, ChevronRight } from 'lucide-react';
import { TESTIMONIALS_CONTENT } from '../data/content';

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-14 sm:py-18 bg-[#F7F8FC] relative overflow-hidden scroll-mt-16">
      
      {/* 1. Atmospheric Ambient Lighting Blooms */}
      <div 
        className="absolute top-1/4 left-1/4 w-[600px] h-[400px] pointer-events-none z-0"
        style={{
          background: 'radial-gradient(circle, rgba(219, 234, 254, 0.45) 0%, transparent 70%)',
          filter: 'blur(50px)'
        }}
      />
      <div 
        className="absolute bottom-6 right-1/4 w-[500px] h-[350px] pointer-events-none z-0"
        style={{
          background: 'radial-gradient(circle, rgba(209, 173, 79, 0.08) 0%, transparent 70%)',
          filter: 'blur(45px)'
        }}
      />

      {/* 2. Subtle Candlestick Patterns on Both Sides (consistent both-side layout) */}
      <div className="absolute left-6 sm:left-12 top-16 bottom-16 w-40 pointer-events-none opacity-[0.04] select-none z-0 flex items-center justify-between">
        <div className="flex flex-col items-center h-32 justify-center">
          <div className="w-[1.5px] h-8 bg-[#17264D]" />
          <div className="w-4 h-16 bg-[#17264D] rounded-xs" />
          <div className="w-[1.5px] h-8 bg-[#17264D]" />
        </div>
        <div className="flex flex-col items-center h-44 justify-center">
          <div className="w-[1.5px] h-10 bg-[#17264D]" />
          <div className="w-4.5 h-22 bg-[#17264D] rounded-xs" />
          <div className="w-[1.5px] h-10 bg-[#17264D]" />
        </div>
        <div className="flex flex-col items-center h-36 justify-center">
          <div className="w-[1.5px] h-8 bg-[#17264D]" />
          <div className="w-4 h-18 bg-[#17264D] rounded-xs" />
          <div className="w-[1.5px] h-8 bg-[#17264D]" />
        </div>
      </div>

      <div className="absolute right-6 sm:right-12 top-14 bottom-14 w-44 pointer-events-none opacity-[0.04] select-none z-0 flex items-center justify-between">
        <div className="flex flex-col items-center h-36 justify-center">
          <div className="w-[1.5px] h-8 bg-[#17264D]" />
          <div className="w-4 h-16 bg-[#17264D] rounded-xs" />
          <div className="w-[1.5px] h-8 bg-[#17264D]" />
        </div>
        <div className="flex flex-col items-center h-48 justify-center">
          <div className="w-[1.5px] h-10 bg-[#17264D]" />
          <div className="w-4.5 h-24 bg-[#17264D] rounded-xs" />
          <div className="w-[1.5px] h-10 bg-[#17264D]" />
        </div>
        <div className="flex flex-col items-center h-40 justify-center">
          <div className="w-[1.5px] h-8 bg-[#17264D]" />
          <div className="w-4 h-18 bg-[#17264D] rounded-xs" />
          <div className="w-[1.5px] h-8 bg-[#17264D]" />
        </div>
      </div>

      {/* 3. Main Container aligned with all sections */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Master White Glassmorphic Tablet matching reference layout */}
        <div className="bg-white/85 backdrop-blur-2xl rounded-[28px] sm:rounded-[34px] border border-white shadow-[0_20px_50px_-15px_rgba(23,38,77,0.07),0_2px_8px_rgba(23,38,77,0.02)] flex flex-col md:flex-row items-stretch overflow-hidden">
          
          {/* Left Fluted Architectural Wave Panel (debossed vertical glass waves in white theme) */}
          <div className="hidden md:flex w-14 sm:w-16 lg:w-20 shrink-0 border-r border-slate-200/60 relative overflow-hidden bg-slate-50/50 items-center justify-center select-none">
            <svg 
              className="w-full h-full min-h-[440px]" 
              viewBox="0 0 80 440" 
              preserveAspectRatio="none" 
              fill="none"
            >
              {/* Wave 1: Debossed shading + highlight */}
              <path
                d="M 22 0 Q 32 30, 22 60 T 22 120 T 22 180 T 22 240 T 22 300 T 22 360 T 22 420"
                stroke="rgba(23, 38, 77, 0.12)"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <path
                d="M 20.5 0 Q 30.5 30, 20.5 60 T 20.5 120 T 20.5 180 T 20.5 240 T 20.5 300 T 20.5 360 T 20.5 420"
                stroke="rgba(255, 255, 255, 0.95)"
                strokeWidth="2"
                strokeLinecap="round"
              />

              {/* Wave 2 */}
              <path
                d="M 40 0 Q 50 30, 40 60 T 40 120 T 40 180 T 40 240 T 40 300 T 40 360 T 40 420"
                stroke="rgba(23, 38, 77, 0.12)"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <path
                d="M 38.5 0 Q 48.5 30, 38.5 60 T 38.5 120 T 38.5 180 T 38.5 240 T 38.5 300 T 38.5 360 T 38.5 420"
                stroke="rgba(255, 255, 255, 0.95)"
                strokeWidth="2"
                strokeLinecap="round"
              />

              {/* Wave 3 */}
              <path
                d="M 58 0 Q 68 30, 58 60 T 58 120 T 58 180 T 58 240 T 58 300 T 58 360 T 58 420"
                stroke="rgba(23, 38, 77, 0.12)"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <path
                d="M 56.5 0 Q 66.5 30, 56.5 60 T 56.5 120 T 56.5 180 T 56.5 240 T 56.5 300 T 56.5 360 T 56.5 420"
                stroke="rgba(255, 255, 255, 0.95)"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </div>

          {/* Main Content Area: Header + 3 Cards */}
          <div className="flex-1 p-5 sm:p-7 lg:p-8 flex flex-col justify-between">
            
            {/* Top Header */}
            <div className="mb-5 sm:mb-6 text-left">
              
              {/* Pill Badge matching reference layout */}
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-200/90 text-[11px] font-bold text-[#17264D] uppercase tracking-wider mb-2 shadow-xs">
                <span className="w-1.5 h-1.5 rounded-full bg-[#D1AD4F]" />
                <span>{TESTIMONIALS_CONTENT.label}</span>
              </div>

              {/* Heading */}
              <h2 className="font-display text-2xl sm:text-3xl lg:text-[34px] font-extrabold text-[#17264D] tracking-tight leading-[1.14] mb-1.5">
                {TESTIMONIALS_CONTENT.heading}
              </h2>

              {/* Subheading / Description */}
              <p className="text-xs sm:text-sm text-[#63718B] leading-relaxed max-w-xl font-normal">
                Hear from our satisfied clients who have experienced our market intelligence.
              </p>
            </div>

            {/* 3 Compact Testimonial Cards */}
            <div className="relative">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4.5 lg:gap-5.5 items-stretch">
                {TESTIMONIALS_CONTENT.testimonials.map((item) => (
                  <div
                    key={item.id}
                    className="bg-white/95 backdrop-blur-xl rounded-[22px] sm:rounded-[24px] p-4.5 sm:p-5 border border-slate-200/70 shadow-[0_10px_24px_-6px_rgba(23,38,77,0.05)] hover:-translate-y-1 hover:shadow-[0_16px_32px_-6px_rgba(23,38,77,0.1)] transition-all duration-300 flex flex-col items-center text-center justify-between group"
                  >
                    
                    {/* Top Content (Avatar + Name + Role + Rating + Quote) */}
                    <div className="flex flex-col items-center w-full">
                      
                      {/* Compact Circular Avatar Photo */}
                      <div className="w-15 h-15 sm:w-16 sm:h-16 rounded-full border-2 border-white shadow-[0_4px_12px_rgba(23,38,77,0.08)] mb-2.5 overflow-hidden relative group-hover:border-[#D1AD4F]/70 transition-colors shrink-0 bg-slate-100">
                        {item.avatar ? (
                          <img
                            src={item.avatar}
                            alt={item.name}
                            className="w-full h-full object-cover"
                            loading="eager"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center font-bold text-sm text-[#D1AD4F] bg-[#162447]">
                            {item.initials}
                          </div>
                        )}
                      </div>

                      {/* Name */}
                      <h3 className="font-display font-bold text-base sm:text-[17px] text-[#17264D] tracking-tight mb-0.5 leading-snug">
                        {item.name}
                      </h3>

                      {/* Role */}
                      <p className="text-[11.5px] sm:text-xs text-[#63718B] font-medium mb-1.5">
                        {item.role}
                      </p>

                      {/* 5 Gold Stars Rating */}
                      <div className="flex items-center justify-center gap-0.5 mb-2">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-3 h-3 fill-[#D1AD4F] text-[#D1AD4F]" />
                        ))}
                      </div>

                      {/* Quote */}
                      <p className="text-[12px] sm:text-[12.8px] text-[#475569] leading-relaxed font-normal mb-3 italic">
                        "{item.quote}"
                      </p>
                    </div>

                    {/* Verified Trader Badge at Bottom */}
                    <div className="w-full pt-2.5 border-t border-slate-100/90 flex items-center justify-center gap-1 text-[10.5px] font-semibold text-emerald-700 mt-auto">
                      <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                      <span>Verified Trader</span>
                    </div>

                  </div>
                ))}
              </div>

              {/* Slider Next Navigation Button on Right (matching reference image) */}
              <button
                className="hidden lg:flex absolute -right-3.5 top-1/2 -translate-y-1/2 w-8.5 h-8.5 rounded-full bg-white border border-slate-200/90 text-[#17264D] shadow-[0_4px_12px_rgba(23,38,77,0.1)] items-center justify-center hover:bg-slate-50 hover:border-[#D1AD4F]/60 hover:scale-105 transition-all cursor-pointer z-20"
                aria-label="Next testimonials"
              >
                <ChevronRight className="w-4 h-4 text-[#17264D]" />
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

