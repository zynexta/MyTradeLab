import React from 'react';
import { Zap, ArrowRight, Bell } from 'lucide-react';
import { HOW_IT_WORKS_CONTENT } from '../data/content';

export default function HowItWorks({ onStartFree }) {
  return (
    <section id="how-it-works" className="py-14 sm:py-20 lg:py-24 bg-[#F8FAFC] relative overflow-hidden scroll-mt-16">
      
      {/* Target anchor for navbar 'Get started' link */}
      <div id="get-started" className="absolute -top-16 left-0" />

      {/* Atmospheric Ambient Lighting Blooms */}
      <div 
        className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[450px] pointer-events-none z-0"
        style={{
          background: 'radial-gradient(circle, rgba(219, 234, 254, 0.45) 0%, rgba(240, 246, 255, 0.2) 60%, transparent 80%)',
          filter: 'blur(50px)'
        }}
      />
      <div 
        className="absolute bottom-4 right-[12%] w-[500px] h-[350px] pointer-events-none z-0"
        style={{
          background: 'radial-gradient(circle, rgba(209, 173, 79, 0.08) 0%, transparent 70%)',
          filter: 'blur(45px)'
        }}
      />

      {/* Subtle Low-Opacity Background Candlestick Outlines */}
      <div className="absolute left-6 sm:left-12 top-24 bottom-24 w-40 pointer-events-none opacity-[0.04] select-none z-0 flex items-center justify-between">
        <div className="flex flex-col items-center h-40 justify-center">
          <div className="w-[1.5px] h-10 bg-[#17264D]" />
          <div className="w-4 h-20 bg-[#17264D] rounded-xs" />
          <div className="w-[1.5px] h-10 bg-[#17264D]" />
        </div>
        <div className="flex flex-col items-center h-52 justify-center">
          <div className="w-[1.5px] h-12 bg-[#17264D]" />
          <div className="w-4.5 h-26 bg-[#17264D] rounded-xs" />
          <div className="w-[1.5px] h-12 bg-[#17264D]" />
        </div>
        <div className="flex flex-col items-center h-44 justify-center">
          <div className="w-[1.5px] h-10 bg-[#17264D]" />
          <div className="w-4 h-22 bg-[#17264D] rounded-xs" />
          <div className="w-[1.5px] h-10 bg-[#17264D]" />
        </div>
      </div>

      <div className="absolute right-6 sm:right-14 top-20 bottom-20 w-44 pointer-events-none opacity-[0.04] select-none z-0 flex items-center justify-between">
        <div className="flex flex-col items-center h-36 justify-center">
          <div className="w-[1.5px] h-8 bg-[#17264D]" />
          <div className="w-4 h-16 bg-[#17264D] rounded-xs" />
          <div className="w-[1.5px] h-8 bg-[#17264D]" />
        </div>
        <div className="flex flex-col items-center h-48 justify-center">
          <div className="w-[1.5px] h-10 bg-[#17264D]" />
          <div className="w-4 h-22 bg-[#17264D] rounded-xs" />
          <div className="w-[1.5px] h-10 bg-[#17264D]" />
        </div>
        <div className="flex flex-col items-center h-56 justify-center">
          <div className="w-[1.5px] h-12 bg-[#17264D]" />
          <div className="w-4.5 h-30 bg-[#17264D] rounded-xs" />
          <div className="w-[1.5px] h-12 bg-[#17264D]" />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          
          {/* Badge Pill with Lightning Icon */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/95 backdrop-blur-md border border-slate-200/80 shadow-[0_2px_8px_rgba(23,38,77,0.04)] text-xs font-bold text-[#17264D] tracking-wider uppercase mb-3 hover:border-[#D1AD4F]/40 transition-colors">
            <Zap className="w-3.5 h-3.5 text-[#F59E0B] fill-[#F59E0B]" />
            <span>{HOW_IT_WORKS_CONTENT.label}</span>
          </div>

          {/* Headline with 'under 5 minutes.' highlighted in Metallic Gold */}
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#17264D] tracking-tight leading-[1.15]">
            From signup to your first signal in{' '}
            <span className="relative inline-block text-[#C9A84C] whitespace-nowrap">
              under 5 minutes.
              {/* Hand-brushed curved gold underline */}
              <svg
                className="absolute -bottom-2 sm:-bottom-2.5 left-1/2 -translate-x-1/2 w-44 sm:w-52 h-2.5 pointer-events-none"
                viewBox="0 0 200 14"
                fill="none"
              >
                <defs>
                  <linearGradient id="goldSwoopUnderline" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#C9A84C" stopOpacity="0.15" />
                    <stop offset="25%" stopColor="#D1AD4F" />
                    <stop offset="50%" stopColor="#ECC867" />
                    <stop offset="75%" stopColor="#D1AD4F" />
                    <stop offset="100%" stopColor="#C9A84C" stopOpacity="0.15" />
                  </linearGradient>
                </defs>
                <path
                  d="M 4 10 C 60 2, 140 2, 196 10 C 140 5, 60 5, 4 10 Z"
                  fill="url(#goldSwoopUnderline)"
                />
              </svg>
            </span>
          </h2>

        </div>

        {/* 3 Step Cards Matching Reference Image Exact Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch mb-8 sm:mb-10">
          
          {/* ================= CARD 1: Step 01 (Create your account.) ================= */}
          <div className="bg-white/95 backdrop-blur-2xl rounded-[26px] p-5 sm:p-5.5 border border-white shadow-[0_16px_36px_-12px_rgba(23,38,77,0.08),0_2px_6px_rgba(23,38,77,0.02)] hover:shadow-[0_24px_50px_-12px_rgba(23,38,77,0.13)] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between relative overflow-hidden group">
            
            {/* Fluid Cyan Background Line Waves */}
            <svg
              className="absolute bottom-0 right-0 w-48 h-24 pointer-events-none opacity-50 group-hover:opacity-75 transition-opacity duration-300"
              viewBox="0 0 200 90"
              fill="none"
            >
              <path
                d="M 0 75 C 35 75, 60 85, 95 62 C 130 38, 155 70, 200 28"
                stroke="#38BDF8"
                strokeWidth="1.75"
                strokeLinecap="round"
              />
              <path
                d="M 20 85 C 50 85, 80 88, 110 74 C 140 60, 165 78, 200 48"
                stroke="#7DD3FC"
                strokeWidth="1"
                strokeOpacity="0.45"
                strokeLinecap="round"
              />
            </svg>

            {/* Glossy Metallic Electric Blue Bottom-Left Corner Swoosh */}
            <svg
              viewBox="0 0 120 120"
              className="absolute bottom-0 left-0 w-24 sm:w-26 h-24 sm:h-26 pointer-events-none z-10"
              fill="none"
            >
              <defs>
                <linearGradient id="blueSwooshBase" x1="0" y1="1" x2="1" y2="0">
                  <stop offset="0%" stopColor="#0B309A" />
                  <stop offset="30%" stopColor="#1D4ED8" />
                  <stop offset="65%" stopColor="#2563EB" />
                  <stop offset="90%" stopColor="#38BDF8" />
                  <stop offset="100%" stopColor="#60A5FA" stopOpacity="0" />
                </linearGradient>
                <linearGradient id="blueRimStroke" x1="0" y1="1" x2="1" y2="0">
                  <stop offset="0%" stopColor="#3B82F6" />
                  <stop offset="35%" stopColor="#60A5FA" />
                  <stop offset="70%" stopColor="#BAE6FD" />
                  <stop offset="95%" stopColor="#FFFFFF" />
                  <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
                </linearGradient>
                <radialGradient id="blueGlint" cx="20%" cy="80%" r="50%">
                  <stop offset="0%" stopColor="#E0F2FE" stopOpacity="0.9" />
                  <stop offset="40%" stopColor="#38BDF8" stopOpacity="0.6" />
                  <stop offset="100%" stopColor="#1D4ED8" stopOpacity="0" />
                </radialGradient>
              </defs>
              <path
                d="M 0 120 L 0 48 C 6 80, 36 110, 118 120 Z"
                fill="url(#blueSwooshBase)"
              />
              <path
                d="M 0 48 C 6 80, 36 110, 118 120"
                stroke="url(#blueRimStroke)"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
              <circle cx="22" cy="100" r="12" fill="url(#blueGlint)" />
            </svg>

            <div>
              {/* Top Row: 01 Number + 3D User Avatar Badge */}
              <div className="flex items-center justify-between mb-2 sm:mb-2.5">
                <span className="font-display font-extrabold text-[32px] sm:text-[36px] text-[#A5C4F5] tracking-tight leading-none select-none">
                  01
                </span>

                {/* 3D User Avatar with Plus Floating Badge */}
                <div className="relative">
                  <div className="absolute inset-0 bg-blue-400/20 rounded-2xl blur-md" />
                  <div className="w-12 h-12 sm:w-13 sm:h-13 rounded-2xl bg-gradient-to-b from-white via-white/90 to-blue-50/70 border border-white shadow-[0_6px_16px_rgba(29,78,216,0.12),inset_0_1px_1px_rgba(255,255,255,1)] flex items-center justify-center relative z-10 group-hover:scale-105 transition-transform duration-300">
                    <svg width="30" height="30" viewBox="0 0 36 36" fill="none">
                      <defs>
                        <linearGradient id="avatarHead3D" x1="0" y1="0" x2="1" y2="1">
                          <stop offset="0%" stopColor="#3B82F6" />
                          <stop offset="40%" stopColor="#1E40AF" />
                          <stop offset="100%" stopColor="#17264D" />
                        </linearGradient>
                        <linearGradient id="avatarTorso3D" x1="0" y1="0" x2="1" y2="1">
                          <stop offset="0%" stopColor="#2563EB" />
                          <stop offset="50%" stopColor="#1E3A8A" />
                          <stop offset="100%" stopColor="#0F172A" />
                        </linearGradient>
                        <linearGradient id="plusBadgeGrad" x1="0" y1="0" x2="1" y2="1">
                          <stop offset="0%" stopColor="#2563EB" />
                          <stop offset="100%" stopColor="#17264D" />
                        </linearGradient>
                      </defs>
                      <circle cx="15" cy="11.5" r="5.2" fill="url(#avatarHead3D)" />
                      <ellipse cx="13.5" cy="9.8" rx="1.8" ry="1.1" fill="white" opacity="0.5" />
                      <path
                        d="M 6.5 26.5 C 6.5 20, 10 18, 15 18 C 20 18, 23.5 20, 23.5 26.5 Z"
                        fill="url(#avatarTorso3D)"
                      />
                      <circle cx="25.5" cy="19.5" r="5.5" fill="url(#plusBadgeGrad)" stroke="white" strokeWidth="1.5" />
                      <path
                        d="M 25.5 16.8 L 25.5 22.2 M 22.8 19.5 L 28.2 19.5"
                        stroke="white"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                      />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Title & Description */}
              <h3 className="font-display text-lg sm:text-[19px] font-bold text-[#17264D] tracking-tight mb-1 sm:mb-1.5 leading-snug">
                {HOW_IT_WORKS_CONTENT.steps[0].title}
              </h3>
              <p className="text-[13px] sm:text-[13.5px] text-[#5B6B8A] leading-relaxed mb-3 font-normal">
                {HOW_IT_WORKS_CONTENT.steps[0].description}
              </p>
            </div>

            {/* Bottom Row: Tag + Circular White Arrow Button */}
            <div className="pt-2 flex items-center justify-between relative z-20 mt-auto">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#17264D]">
                <Zap className="w-3.5 h-3.5 text-[#F59E0B] fill-[#F59E0B]" />
                <span>{HOW_IT_WORKS_CONTENT.steps[0].actionText}</span>
              </div>
              <button
                onClick={onStartFree}
                className="w-8.5 h-8.5 sm:w-9 sm:h-9 rounded-full bg-white border border-slate-200/80 shadow-[0_2px_6px_rgba(23,38,77,0.06)] flex items-center justify-center text-[#17264D] group-hover:border-[#17264D]/40 group-hover:translate-x-0.5 transition-all flex-shrink-0 cursor-pointer"
                aria-label="Create account"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>

          {/* ================= CARD 2: Step 02 (Pick your tools.) ================= */}
          <div className="bg-white/95 backdrop-blur-2xl rounded-[26px] p-5 sm:p-5.5 border border-white shadow-[0_16px_36px_-12px_rgba(23,38,77,0.08),0_2px_6px_rgba(23,38,77,0.02)] hover:shadow-[0_24px_50px_-12px_rgba(23,38,77,0.13)] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between relative overflow-hidden group">
            
            {/* Fluid Gold Background Line Waves */}
            <svg
              className="absolute bottom-0 right-0 w-48 h-24 pointer-events-none opacity-45 group-hover:opacity-70 transition-opacity duration-300"
              viewBox="0 0 200 90"
              fill="none"
            >
              <path
                d="M 0 75 C 35 75, 60 85, 95 62 C 130 38, 155 70, 200 28"
                stroke="#D1AD4F"
                strokeWidth="1.75"
                strokeLinecap="round"
              />
              <path
                d="M 20 85 C 50 85, 80 88, 110 74 C 140 60, 165 78, 200 48"
                stroke="#FDE68A"
                strokeWidth="1"
                strokeOpacity="0.45"
                strokeLinecap="round"
              />
            </svg>

            {/* Glossy Metallic Warm Gold Bottom-Left Corner Swoosh */}
            <svg
              viewBox="0 0 120 120"
              className="absolute bottom-0 left-0 w-24 sm:w-26 h-24 sm:h-26 pointer-events-none z-10"
              fill="none"
            >
              <defs>
                <linearGradient id="goldSwooshBase" x1="0" y1="1" x2="1" y2="0">
                  <stop offset="0%" stopColor="#78350F" />
                  <stop offset="30%" stopColor="#B45309" />
                  <stop offset="65%" stopColor="#D97706" />
                  <stop offset="90%" stopColor="#FBBF24" />
                  <stop offset="100%" stopColor="#FDE68A" stopOpacity="0" />
                </linearGradient>
                <linearGradient id="goldRimStroke" x1="0" y1="1" x2="1" y2="0">
                  <stop offset="0%" stopColor="#D97706" />
                  <stop offset="35%" stopColor="#F59E0B" />
                  <stop offset="70%" stopColor="#FDE68A" />
                  <stop offset="95%" stopColor="#FFFFFF" />
                  <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
                </linearGradient>
                <radialGradient id="goldGlint" cx="20%" cy="80%" r="50%">
                  <stop offset="0%" stopColor="#FEF3C7" stopOpacity="0.9" />
                  <stop offset="40%" stopColor="#FBBF24" stopOpacity="0.6" />
                  <stop offset="100%" stopColor="#B45309" stopOpacity="0" />
                </radialGradient>
              </defs>
              <path
                d="M 0 120 L 0 48 C 6 80, 36 110, 118 120 Z"
                fill="url(#goldSwooshBase)"
              />
              <path
                d="M 0 48 C 6 80, 36 110, 118 120"
                stroke="url(#goldRimStroke)"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
              <circle cx="22" cy="100" r="12" fill="url(#goldGlint)" />
            </svg>

            <div>
              {/* Top Row: 02 Number + 3D Navy Toolkit Icon */}
              <div className="flex items-center justify-between mb-2 sm:mb-2.5">
                <span className="font-display font-extrabold text-[32px] sm:text-[36px] text-[#A5C4F5] tracking-tight leading-none select-none">
                  02
                </span>

                {/* 3D Navy Toolkit / Briefcase Floating Badge */}
                <div className="relative">
                  <div className="absolute inset-0 bg-blue-500/15 rounded-2xl blur-md" />
                  <div className="w-12 h-12 sm:w-13 sm:h-13 rounded-2xl bg-gradient-to-b from-white via-white/90 to-blue-50/70 border border-white shadow-[0_6px_16px_rgba(23,38,77,0.14),inset_0_1px_1px_rgba(255,255,255,1)] flex items-center justify-center relative z-10 group-hover:scale-105 transition-transform duration-300">
                    <svg width="30" height="30" viewBox="0 0 36 36" fill="none">
                      <defs>
                        <linearGradient id="caseLid3D" x1="0" y1="0" x2="1" y2="1">
                          <stop offset="0%" stopColor="#3B82F6" />
                          <stop offset="50%" stopColor="#1E3A8A" />
                          <stop offset="100%" stopColor="#17264D" />
                        </linearGradient>
                        <linearGradient id="caseBody3D" x1="0" y1="0" x2="1" y2="1">
                          <stop offset="0%" stopColor="#1E3A8A" />
                          <stop offset="100%" stopColor="#0F172A" />
                        </linearGradient>
                        <linearGradient id="claspSilver" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#FFFFFF" />
                          <stop offset="100%" stopColor="#94A3B8" />
                        </linearGradient>
                      </defs>
                      <path
                        d="M 13 8.5 C 13 6.5, 23 6.5, 23 8.5 L 23 11 L 13 11 Z"
                        stroke="#60A5FA"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        fill="none"
                      />
                      <rect x="5" y="11" width="26" height="8" rx="2.5" fill="url(#caseLid3D)" />
                      <line x1="6.5" y1="12" x2="29.5" y2="12" stroke="rgba(255,255,255,0.45)" strokeWidth="1" strokeLinecap="round" />
                      <rect x="5" y="18" width="26" height="11" rx="2.5" fill="url(#caseBody3D)" />
                      <rect x="15" y="15.5" width="6" height="5" rx="1.5" fill="url(#claspSilver)" stroke="#64748B" strokeWidth="0.5" />
                      <rect x="16.5" y="17" width="3" height="2" rx="0.5" fill="#1E293B" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Title & Description */}
              <h3 className="font-display text-lg sm:text-[19px] font-bold text-[#17264D] tracking-tight mb-1 sm:mb-1.5 leading-snug">
                {HOW_IT_WORKS_CONTENT.steps[1].title}
              </h3>
              <p className="text-[13px] sm:text-[13.5px] text-[#5B6B8A] leading-relaxed mb-3 font-normal">
                {HOW_IT_WORKS_CONTENT.steps[1].description}
              </p>
            </div>

            {/* Bottom Row: Tag + Circular White Arrow Button */}
            <div className="pt-2 flex items-center justify-between relative z-20 mt-auto">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#17264D]">
                <div className="grid grid-cols-2 gap-0.5">
                  <div className="w-1.5 h-1.5 rounded-[1px] bg-[#D1AD4F]" />
                  <div className="w-1.5 h-1.5 rounded-[1px] bg-[#D1AD4F]" />
                  <div className="w-1.5 h-1.5 rounded-[1px] bg-[#D1AD4F]" />
                  <div className="w-1.5 h-1.5 rounded-[1px] bg-[#D1AD4F]" />
                </div>
                <span>{HOW_IT_WORKS_CONTENT.steps[1].actionText}</span>
              </div>
              <button
                onClick={onStartFree}
                className="w-8.5 h-8.5 sm:w-9 sm:h-9 rounded-full bg-white border border-slate-200/80 shadow-[0_2px_6px_rgba(23,38,77,0.06)] flex items-center justify-center text-[#17264D] group-hover:border-[#17264D]/40 group-hover:translate-x-0.5 transition-all flex-shrink-0 cursor-pointer"
                aria-label="Pick your tools"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>

          {/* ================= CARD 3: Step 03 (Trade with confidence.) ================= */}
          <div className="bg-white/95 backdrop-blur-2xl rounded-[26px] p-5 sm:p-5.5 border border-white shadow-[0_16px_36px_-12px_rgba(23,38,77,0.08),0_2px_6px_rgba(23,38,77,0.02)] hover:shadow-[0_24px_50px_-12px_rgba(23,38,77,0.13)] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between relative overflow-hidden group">
            
            {/* Fluid Emerald Background Line Waves */}
            <svg
              className="absolute bottom-0 right-0 w-48 h-24 pointer-events-none opacity-50 group-hover:opacity-75 transition-opacity duration-300"
              viewBox="0 0 200 90"
              fill="none"
            >
              <path
                d="M 0 75 C 35 75, 60 85, 95 62 C 130 38, 155 70, 200 28"
                stroke="#10B981"
                strokeWidth="1.75"
                strokeLinecap="round"
              />
              <path
                d="M 20 85 C 50 85, 80 88, 110 74 C 140 60, 165 78, 200 48"
                stroke="#6EE7B7"
                strokeWidth="1"
                strokeOpacity="0.45"
                strokeLinecap="round"
              />
            </svg>

            {/* Glossy Metallic Emerald Green Bottom-Left Corner Swoosh */}
            <svg
              viewBox="0 0 120 120"
              className="absolute bottom-0 left-0 w-24 sm:w-26 h-24 sm:h-26 pointer-events-none z-10"
              fill="none"
            >
              <defs>
                <linearGradient id="greenSwooshBase" x1="0" y1="1" x2="1" y2="0">
                  <stop offset="0%" stopColor="#064E3B" />
                  <stop offset="30%" stopColor="#047857" />
                  <stop offset="65%" stopColor="#059669" />
                  <stop offset="90%" stopColor="#10B981" />
                  <stop offset="100%" stopColor="#34D399" stopOpacity="0" />
                </linearGradient>
                <linearGradient id="greenRimStroke" x1="0" y1="1" x2="1" y2="0">
                  <stop offset="0%" stopColor="#059669" />
                  <stop offset="35%" stopColor="#10B981" />
                  <stop offset="70%" stopColor="#6EE7B7" />
                  <stop offset="95%" stopColor="#FFFFFF" />
                  <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
                </linearGradient>
                <radialGradient id="greenGlint" cx="20%" cy="80%" r="50%">
                  <stop offset="0%" stopColor="#D1FAE5" stopOpacity="0.9" />
                  <stop offset="40%" stopColor="#34D399" stopOpacity="0.6" />
                  <stop offset="100%" stopColor="#047857" stopOpacity="0" />
                </radialGradient>
              </defs>
              <path
                d="M 0 120 L 0 48 C 6 80, 36 110, 118 120 Z"
                fill="url(#greenSwooshBase)"
              />
              <path
                d="M 0 48 C 6 80, 36 110, 118 120"
                stroke="url(#greenRimStroke)"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
              <circle cx="22" cy="100" r="12" fill="url(#greenGlint)" />
            </svg>

            <div>
              {/* Top Row: 03 Number + 3D Bar Chart Trend Icon */}
              <div className="flex items-center justify-between mb-2 sm:mb-2.5">
                <span className="font-display font-extrabold text-[32px] sm:text-[36px] text-[#A5C4F5] tracking-tight leading-none select-none">
                  03
                </span>

                {/* 3D Bar Chart with Trend Arrow Floating Badge */}
                <div className="relative">
                  <div className="absolute inset-0 bg-emerald-400/20 rounded-2xl blur-md" />
                  <div className="w-12 h-12 sm:w-13 sm:h-13 rounded-2xl bg-gradient-to-b from-white via-white/90 to-blue-50/70 border border-white shadow-[0_6px_16px_rgba(16,185,129,0.12),inset_0_1px_1px_rgba(255,255,255,1)] flex items-center justify-center relative z-10 group-hover:scale-105 transition-transform duration-300">
                    <svg width="30" height="30" viewBox="0 0 36 36" fill="none">
                      <defs>
                        <linearGradient id="barFront" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#1E3A8A" />
                          <stop offset="100%" stopColor="#0F172A" />
                        </linearGradient>
                        <linearGradient id="barTop" x1="0" y1="0" x2="1" y2="0">
                          <stop offset="0%" stopColor="#3B82F6" />
                          <stop offset="100%" stopColor="#1E40AF" />
                        </linearGradient>
                        <linearGradient id="trendArrow3D" x1="0" y1="1" x2="1" y2="0">
                          <stop offset="0%" stopColor="#2563EB" />
                          <stop offset="60%" stopColor="#38BDF8" />
                          <stop offset="100%" stopColor="#60A5FA" />
                        </linearGradient>
                      </defs>
                      <rect x="7" y="21" width="4.5" height="9" rx="1" fill="url(#barFront)" />
                      <rect x="7" y="20.5" width="4.5" height="1.5" rx="0.5" fill="url(#barTop)" />
                      <rect x="14" y="16" width="4.5" height="14" rx="1" fill="url(#barFront)" />
                      <rect x="14" y="15.5" width="4.5" height="1.5" rx="0.5" fill="url(#barTop)" />
                      <rect x="21" y="11" width="4.5" height="19" rx="1" fill="url(#barFront)" />
                      <rect x="21" y="10.5" width="4.5" height="1.5" rx="0.5" fill="url(#barTop)" />
                      <path
                        d="M 6.5 19.5 L 13.5 13.5 L 18.5 16.5 L 26.5 7.5"
                        stroke="url(#trendArrow3D)"
                        strokeWidth="2.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M 21.5 7.5 L 26.5 7.5 L 26.5 12.5"
                        stroke="url(#trendArrow3D)"
                        strokeWidth="2.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Title & Description */}
              <h3 className="font-display text-lg sm:text-[19px] font-bold text-[#17264D] tracking-tight mb-1 sm:mb-1.5 leading-snug">
                {HOW_IT_WORKS_CONTENT.steps[2].title}
              </h3>
              <p className="text-[13px] sm:text-[13.5px] text-[#5B6B8A] leading-relaxed mb-3 font-normal">
                {HOW_IT_WORKS_CONTENT.steps[2].description}
              </p>
            </div>

            {/* Bottom Row: Tag + Circular White Arrow Button */}
            <div className="pt-2 flex items-center justify-between relative z-20 mt-auto">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#17264D]">
                <Bell className="w-3.5 h-3.5 text-[#F59E0B] fill-[#F59E0B]" />
                <span>{HOW_IT_WORKS_CONTENT.steps[2].actionText}</span>
              </div>
              <button
                onClick={onStartFree}
                className="w-8.5 h-8.5 sm:w-9 sm:h-9 rounded-full bg-white border border-slate-200/80 shadow-[0_2px_6px_rgba(23,38,77,0.06)] flex items-center justify-center text-[#17264D] group-hover:border-[#17264D]/40 group-hover:translate-x-0.5 transition-all flex-shrink-0 cursor-pointer"
                aria-label="Trade with confidence"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>

        </div>

        {/* 5. Bottom CTA Bar with Premium Rectangular Button (6-8px Radius) */}
        <div className="relative flex items-center justify-center">
          
          {/* Subtle Horizontal Divider Line */}
          <div className="absolute inset-0 flex items-center pointer-events-none">
            <div className="w-full border-t border-gray-200/60" />
          </div>

          {/* Deep Navy CTA Rectangular Button with 6-8px Radius (rounded-lg) */}
          <div className="relative group">
            {/* Warm Ambient Glow */}
            <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-44 h-5 bg-[#D1AD4F]/25 rounded-lg blur-md pointer-events-none group-hover:bg-[#D1AD4F]/45 transition-all duration-300" />
            
            <button
              onClick={onStartFree}
              className="relative z-10 inline-flex items-center gap-2.5 px-7 py-3 rounded-lg font-semibold text-white bg-[#17264D] hover:bg-[#0f1a36] active:scale-[0.98] transition-all shadow-[0_4px_16px_rgba(23,38,77,0.22)] hover:shadow-[0_6px_20px_rgba(23,38,77,0.28)] border border-[#17264D] text-sm sm:text-base cursor-pointer"
            >
              <span>Start trading in under 5 minutes</span>
              <span className="text-[#D1AD4F] font-bold group-hover:translate-x-1 transition-transform duration-200">→</span>
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
