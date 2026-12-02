import React from 'react';
import {
  Zap,
  ArrowRight,
  Bell,
  UserPlus,
  Briefcase,
  TrendingUp,
  LayoutGrid,
} from 'lucide-react';
import { HOW_IT_WORKS_CONTENT } from '../data/content';

const STEP_META = [
  {
    MainIcon: UserPlus,
    ActionIcon: Zap,
    ariaLabel: 'Create account',
  },
  {
    MainIcon: Briefcase,
    ActionIcon: LayoutGrid,
    ariaLabel: 'Pick your tools',
  },
  {
    MainIcon: TrendingUp,
    ActionIcon: Bell,
    ariaLabel: 'Trade with confidence',
  },
];

export default function HowItWorks({ onStartFree }) {
  return (
    <section
      id="how-it-works"
      className="py-16 sm:py-22 bg-gradient-to-b from-white via-[#F8FAFC] to-white relative overflow-hidden scroll-mt-16"
    >
      {/* Target anchor for navbar 'Get started' link */}
      <div id="get-started" className="absolute -top-16 left-0" />

      {/* Subtle Fintech Grid & Soft Ambient Glow */}
      <div className="absolute inset-0 bg-fintech-grid opacity-45 pointer-events-none z-0" />
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[780px] h-[360px] pointer-events-none z-0"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(219, 234, 254, 0.45) 0%, rgba(209, 173, 79, 0.04) 55%, transparent 80%)',
          filter: 'blur(45px)',
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          {/* Badge Pill */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-slate-200/90 shadow-[0_2px_10px_rgba(23,38,77,0.04)] text-xs font-bold text-[#17264D] tracking-wider uppercase mb-3.5 hover:border-[#D1AD4F]/50 transition-colors">
            <Zap className="w-3.5 h-3.5 text-[#D1AD4F] fill-[#D1AD4F]" />
            <span>{HOW_IT_WORKS_CONTENT.label}</span>
          </div>

          {/* Headline with 'under 5 minutes.' highlighted in Gold */}
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#17264D] tracking-tight leading-[1.15]">
            From signup to your first signal in{' '}
            <span className="relative inline-block text-[#C9A84C] whitespace-nowrap">
              under 5 minutes.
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

        {/* 3 Tactile 3D White Step Cards with Complete Borders */}
        <div className="relative mb-10 sm:mb-12">
          {/* Subtle Horizontal Connector Track on Desktop */}
          <div className="hidden md:block absolute top-1/2 left-12 right-12 -translate-y-1/2 border-t border-dashed border-slate-200/90 pointer-events-none z-0" />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-7 items-stretch relative z-10">
            {HOW_IT_WORKS_CONTENT.steps.map((step, idx) => {
              const { MainIcon, ActionIcon, ariaLabel } = STEP_META[idx];
              const isThird = idx === 2;

              return (
                <div
                  key={step.number}
                  className={`bg-white rounded-xl p-5 sm:p-6 flex flex-col justify-between relative overflow-hidden group transition-all duration-300 ${
                    isThird
                      ? 'border-[1.5px] border-[#17264D]/25 shadow-[0_5px_0_0_#CBD5E1,0_18px_36px_-8px_rgba(23,38,77,0.16),0_0_24px_rgba(56,189,248,0.12)] hover:-translate-y-1.5 hover:border-[#17264D]/45 hover:shadow-[0_7px_0_0_#CBD5E1,0_24px_44px_-10px_rgba(23,38,77,0.22),0_0_28px_rgba(56,189,248,0.18)]'
                      : 'border-[1.5px] border-slate-200/95 shadow-[0_5px_0_0_#E2E8F0,0_14px_28px_-8px_rgba(23,38,77,0.10)] hover:-translate-y-1.5 hover:border-slate-300 hover:shadow-[0_7px_0_0_#CBD5E1,0_20px_38px_-10px_rgba(23,38,77,0.15)]'
                  }`}
                >
                  {/* Diagonal Glass Sheen Sweep on 3rd Card Only (Crisp Cool White/Ice Glint) */}
                  {isThird && (
                    <div className="pointer-events-none absolute inset-0 overflow-hidden z-10">
                      <div className="w-1/2 h-full bg-gradient-to-r from-transparent via-sky-100/55 to-transparent animate-glass-sheen" />
                    </div>
                  )}

                  {/* Subtle Cool Ambient Depth Glow on 3rd Card */}
                  {isThird && (
                    <div
                      className="absolute -bottom-10 -right-10 w-36 h-36 rounded-full pointer-events-none z-0 animate-pulse"
                      style={{
                        background: 'radial-gradient(circle, rgba(56, 189, 248, 0.14) 0%, transparent 70%)',
                        filter: 'blur(18px)',
                      }}
                    />
                  )}

                  <div className="relative z-20">
                    {/* Top Row: Step Number + 3D Navy/Gold Icon Box */}
                    <div className="flex items-center justify-between mb-4">
                      <div className="inline-flex items-center gap-2">
                        <span
                          className={`font-display font-extrabold text-2xl sm:text-[26px] leading-none select-none transition-colors ${
                            isThird
                              ? 'text-[#17264D]'
                              : 'text-[#17264D]/25 group-hover:text-[#17264D]/55'
                          }`}
                        >
                          {step.number}
                        </span>
                        {isThird ? (
                          <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#38BDF8] opacity-75" />
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#2563EB]" />
                          </span>
                        ) : (
                          <span className="w-4 h-[1.5px] bg-slate-200 group-hover:bg-slate-300 transition-colors" />
                        )}
                      </div>

                      {/* 3D Raised Icon Container */}
                      <div className="relative">
                        {isThird && (
                          <div className="absolute -inset-1 rounded-lg bg-[#38BDF8]/25 blur-[5px] animate-pulse pointer-events-none" />
                        )}
                        <div className="relative z-10 w-10 h-10 rounded-lg bg-[#17264D] text-[#D1AD4F] flex items-center justify-center shadow-[0_3px_0_0_#0B142B,0_6px_14px_rgba(23,38,77,0.22)] group-hover:scale-105 transition-transform duration-300">
                          <MainIcon className="w-4.5 h-4.5" />
                        </div>
                      </div>
                    </div>

                    {/* Title & Description */}
                    <h3 className="font-display text-lg sm:text-[19px] font-bold text-[#17264D] tracking-tight mb-1.5 leading-snug">
                      {step.title}
                    </h3>
                    <p className="text-[13px] sm:text-[13.5px] text-[#63718B] leading-relaxed font-normal">
                      {step.description}
                    </p>
                  </div>

                  {/* Bottom Footer Bar */}
                  <div className="pt-3.5 mt-5 border-t border-slate-100 flex items-center justify-between relative z-20">
                    <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#17264D]">
                      <ActionIcon className="w-3.5 h-3.5 text-[#D1AD4F] fill-[#D1AD4F]/20" />
                      <span>{step.actionText}</span>
                    </div>

                    <button
                      onClick={onStartFree}
                      className={`w-8 h-8 rounded-lg border flex items-center justify-center transition-all duration-300 flex-shrink-0 cursor-pointer ${
                        isThird
                          ? 'bg-[#17264D] text-[#D1AD4F] border-[#17264D] shadow-[0_2px_0_0_#0B142B] group-hover:scale-105'
                          : 'bg-[#F7F8FC] border-slate-200/90 text-[#17264D] shadow-[0_2px_0_0_#E2E8F0] group-hover:bg-[#17264D] group-hover:text-[#D1AD4F] group-hover:border-[#17264D] group-hover:shadow-[0_2px_0_0_#0B142B]'
                      }`}
                      aria-label={ariaLabel}
                    >
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom CTA Bar */}
        <div className="relative flex items-center justify-center">
          <div className="absolute inset-0 flex items-center pointer-events-none">
            <div className="w-full border-t border-slate-200/80" />
          </div>

          <div className="relative group">
            <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-44 h-5 bg-[#D1AD4F]/20 rounded-lg blur-md pointer-events-none group-hover:bg-[#D1AD4F]/40 transition-all duration-300" />
            <button
              onClick={onStartFree}
              className="relative z-10 inline-flex items-center gap-2.5 px-7 py-3 rounded-lg font-semibold text-white bg-[#17264D] hover:bg-[#0f1a36] active:scale-[0.98] transition-all shadow-[0_4px_16px_rgba(23,38,77,0.22)] hover:shadow-[0_6px_20px_rgba(23,38,77,0.28)] border border-[#17264D] text-sm sm:text-base cursor-pointer"
            >
              <span>Start trading in under 5 minutes</span>
              <span className="text-[#D1AD4F] font-bold group-hover:translate-x-1 transition-transform duration-200">
                →
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
