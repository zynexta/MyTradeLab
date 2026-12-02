import React, { useState, useEffect } from 'react';
import {
  Menu,
  X,
  ShieldCheck,
  ChevronRight,
  Layers,
  Building2,
  Sparkles,
  BookOpen,
} from 'lucide-react';
import { BRAND } from '../data/content';

export default function Navbar({ onOpenWhiteLabel, onOpenAbout, onOpenBlog }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 15);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [mobileMenuOpen]);

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-200 bg-white ${
          scrolled
            ? 'shadow-[0_2px_16px_rgba(23,38,77,0.06)] border-b border-[#17264D]/10'
            : 'border-b border-[#17264D]/5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-[68px]">
            {/* Left: Brand Logo */}
            <a
              href="#"
              className="flex items-center gap-3 group focus:outline-none focus:ring-2 focus:ring-[#D1AD4F]/50 rounded-lg p-1"
              aria-label="MyTradeLab Home"
            >
              {/* Flask Monogram */}
              <img
                src="/assets/mtl-monogram-clean.png"
                alt="MyTradeLab Flask Logo"
                className="h-9 w-auto object-contain transition-transform group-hover:scale-105 duration-200"
              />
              {/* Wordmark */}
              <div className="h-8 flex items-center">
                <img
                  src="/assets/mtl-wordmark-clean.png"
                  alt="MyTradeLab"
                  className="h-7 w-auto object-contain"
                />
              </div>
            </a>

            {/* Center Navigation Links */}
            <nav className="hidden md:flex items-center gap-9 text-sm font-medium text-[#17264D]/80">
              <a
                href="#products"
                className="hover:text-[#17264D] transition-colors relative py-1 after:absolute after:bottom-0 after:left-0 after:w-0 hover:after:w-full after:h-[2px] after:bg-[#D1AD4F] after:transition-all"
              >
                Products
              </a>
              <a
                href="#white-label"
                className="hover:text-[#17264D] transition-colors relative py-1 after:absolute after:bottom-0 after:left-0 after:w-0 hover:after:w-full after:h-[2px] after:bg-[#D1AD4F] after:transition-all flex items-center gap-1.5"
              >
                White-label
                <span className="text-[10px] font-semibold tracking-wider uppercase px-1.5 py-0.5 rounded bg-[#D1AD4F]/15 text-[#9e7f2b] border border-[#D1AD4F]/30">
                  B2B
                </span>
              </a>
              <button
                onClick={onOpenAbout}
                className="hover:text-[#17264D] transition-colors relative py-1 after:absolute after:bottom-0 after:left-0 after:w-0 hover:after:w-full after:h-[2px] after:bg-[#D1AD4F] after:transition-all cursor-pointer"
              >
                About
              </button>
              <button
                onClick={onOpenBlog}
                className="hover:text-[#17264D] transition-colors relative py-1 after:absolute after:bottom-0 after:left-0 after:w-0 hover:after:w-full after:h-[2px] after:bg-[#D1AD4F] after:transition-all cursor-pointer"
              >
                Blog
              </button>
            </nav>

            {/* Right: Premium Dark Navy Get Started Button */}
            <div className="hidden md:flex items-center gap-4">
              <a
                href="#get-started"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold text-white bg-[#17264D] hover:bg-[#0f1a36] active:scale-[0.98] transition-all shadow-[0_2px_8px_rgba(23,38,77,0.18)] hover:shadow-[0_4px_14px_rgba(23,38,77,0.25)] border border-[#17264D] group"
              >
                <span>Get started</span>
                <span className="text-[#D1AD4F] font-bold group-hover:translate-x-1 transition-transform duration-200">→</span>
              </a>
            </div>

            {/* Mobile Hamburger Button */}
            <div className="flex md:hidden items-center">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-lg text-[#17264D] hover:bg-[#17264D]/5 focus:outline-none focus:ring-2 focus:ring-[#D1AD4F]"
                aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={mobileMenuOpen}
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu Backdrop & Drawer */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 md:hidden bg-[#0e172e]/55 backdrop-blur-sm transition-opacity"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div
            className="fixed inset-y-0 right-0 w-[88%] max-w-[360px] bg-[#F8FAFC] shadow-[-20px_0_50px_rgba(14,23,46,0.22)] flex flex-col justify-between border-l border-white/60 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Subtle Ambient Top Glow */}
            <div
              className="absolute -top-20 -right-20 w-64 h-64 pointer-events-none rounded-full"
              style={{
                background: 'radial-gradient(circle, rgba(209, 173, 79, 0.14) 0%, rgba(219, 234, 254, 0.25) 50%, transparent 75%)',
                filter: 'blur(30px)',
              }}
            />

            {/* Top Section: Header + Navigation Cards */}
            <div className="relative z-10 flex-1 overflow-y-auto px-5 pt-5 pb-4">
              {/* Header inside mobile drawer */}
              <div className="flex items-center justify-between pb-4 border-b border-[#17264D]/10">
                <div className="flex items-center gap-2.5">
                  <img
                    src="/assets/mtl-monogram-clean.png"
                    alt="MyTradeLab Logo"
                    className="h-8 w-auto"
                  />
                  <img
                    src="/assets/mtl-wordmark-clean.png"
                    alt="MyTradeLab"
                    className="h-6 w-auto"
                  />
                </div>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-9 h-9 rounded-xl bg-white border border-slate-200/90 text-[#17264D] hover:bg-slate-100 hover:border-[#D1AD4F]/50 flex items-center justify-center shadow-xs transition-all cursor-pointer"
                  aria-label="Close menu"
                >
                  <X className="w-4.5 h-4.5" />
                </button>
              </div>

              {/* Navigation Section Label */}
              <div className="mt-5 mb-2.5 px-1 flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#63718B]">
                  Explore Platform
                </span>
                <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200/70">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  Live
                </span>
              </div>

              {/* Premium Navigation Cards */}
              <nav className="flex flex-col gap-2.5">
                <a
                  href="#products"
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-3 rounded-2xl bg-white border border-slate-200/80 shadow-[0_2px_10px_rgba(23,38,77,0.03)] hover:border-[#D1AD4F]/60 hover:shadow-[0_6px_16px_rgba(23,38,77,0.06)] active:scale-[0.99] transition-all flex items-center justify-between gap-3 group"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-blue-50/90 border border-blue-100 text-[#2563EB] flex items-center justify-center shrink-0">
                      <Layers className="w-4.5 h-4.5" />
                    </div>
                    <div className="min-w-0">
                      <div className="font-display font-bold text-[15px] text-[#17264D] leading-tight">
                        Products
                      </div>
                      <div className="text-xs text-[#63718B] truncate mt-0.5">
                        SignalQ & Bubble Markets
                      </div>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-[#63718B]/70 group-hover:text-[#17264D] group-hover:translate-x-0.5 transition-all shrink-0" />
                </a>

                <a
                  href="#white-label"
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-3 rounded-2xl bg-white border border-slate-200/80 shadow-[0_2px_10px_rgba(23,38,77,0.03)] hover:border-[#D1AD4F]/60 hover:shadow-[0_6px_16px_rgba(23,38,77,0.06)] active:scale-[0.99] transition-all flex items-center justify-between gap-3 group"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-amber-50/90 border border-amber-200/70 text-[#C9A84C] flex items-center justify-center shrink-0">
                      <Building2 className="w-4.5 h-4.5" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="font-display font-bold text-[15px] text-[#17264D] leading-tight">
                          White-label
                        </span>
                        <span className="text-[9.5px] font-bold tracking-wider uppercase px-1.5 py-0.5 rounded bg-[#D1AD4F]/15 text-[#9e7f2b] border border-[#D1AD4F]/30">
                          B2B
                        </span>
                      </div>
                      <div className="text-xs text-[#63718B] truncate mt-0.5">
                        For Brokerages & Fintechs
                      </div>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-[#63718B]/70 group-hover:text-[#17264D] group-hover:translate-x-0.5 transition-all shrink-0" />
                </a>

                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenAbout();
                  }}
                  className="w-full text-left p-3 rounded-2xl bg-white border border-slate-200/80 shadow-[0_2px_10px_rgba(23,38,77,0.03)] hover:border-[#D1AD4F]/60 hover:shadow-[0_6px_16px_rgba(23,38,77,0.06)] active:scale-[0.99] transition-all flex items-center justify-between gap-3 group cursor-pointer"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-slate-100 border border-slate-200/90 text-[#17264D] flex items-center justify-center shrink-0">
                      <Sparkles className="w-4.5 h-4.5" />
                    </div>
                    <div className="min-w-0">
                      <div className="font-display font-bold text-[15px] text-[#17264D] leading-tight">
                        About
                      </div>
                      <div className="text-xs text-[#63718B] truncate mt-0.5">
                        MRKC Technologies
                      </div>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-[#63718B]/70 group-hover:text-[#17264D] group-hover:translate-x-0.5 transition-all shrink-0" />
                </button>

                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenBlog();
                  }}
                  className="w-full text-left p-3 rounded-2xl bg-white border border-slate-200/80 shadow-[0_2px_10px_rgba(23,38,77,0.03)] hover:border-[#D1AD4F]/60 hover:shadow-[0_6px_16px_rgba(23,38,77,0.06)] active:scale-[0.99] transition-all flex items-center justify-between gap-3 group cursor-pointer"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-emerald-50/90 border border-emerald-100 text-emerald-600 flex items-center justify-center shrink-0">
                      <BookOpen className="w-4.5 h-4.5" />
                    </div>
                    <div className="min-w-0">
                      <div className="font-display font-bold text-[15px] text-[#17264D] leading-tight">
                        Blog
                      </div>
                      <div className="text-xs text-[#63718B] truncate mt-0.5">
                        Trading Insights & Research
                      </div>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-[#63718B]/70 group-hover:text-[#17264D] group-hover:translate-x-0.5 transition-all shrink-0" />
                </button>
              </nav>
            </div>

            {/* Bottom Actions inside mobile drawer */}
            <div className="relative z-10 p-5 bg-white border-t border-[#17264D]/10 shadow-[0_-8px_24px_rgba(23,38,77,0.04)] flex flex-col gap-2.5">
              <a
                href="#get-started"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full py-3 px-4 rounded-lg text-center text-sm font-semibold text-white bg-[#17264D] hover:bg-[#0f1a36] active:scale-[0.98] transition-all shadow-[0_6px_16px_rgba(23,38,77,0.2)] flex items-center justify-center gap-2 group"
              >
                <span>Get started</span>
                <span className="text-[#D1AD4F] font-bold group-hover:translate-x-1 transition-transform duration-200">→</span>
              </a>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenWhiteLabel();
                }}
                className="w-full py-2.5 px-4 rounded-lg text-center font-semibold text-sm text-[#17264D] bg-[#F7F8FC] hover:bg-slate-100 active:scale-[0.98] transition-all border border-slate-200/90 cursor-pointer"
              >
                Enquire White-label
              </button>
              <div className="flex items-center justify-center gap-1.5 text-[11px] text-[#63718B] pt-1">
                <ShieldCheck className="w-3.5 h-3.5 text-[#D1AD4F] shrink-0" />
                <span>Enterprise grade security · Compliant ready</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
