import React from 'react';
import {
  ShieldAlert,
} from 'lucide-react';
import { FOOTER_CONTENT, BRAND } from '../data/content';

function SocialIcon({ name, className = "w-4 h-4" }) {
  switch (name) {
    case 'X':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );
    case 'LinkedIn':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.25a1.62 1.62 0 1 0 0 3.24 1.62 1.62 0 0 0 0-3.24z" />
        </svg>
      );
    case 'Instagram':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
        </svg>
      );
    case 'YouTube':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
        </svg>
      );
    case 'Telegram':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 00-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.74-.55 2.92-1.27 4.86-2.11 5.83-2.52 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .38z" />
        </svg>
      );
    default:
      return null;
  }
}

export default function Footer({ onOpenAbout, onOpenWhiteLabel, onOpenBlog, onOpenSignalQ, onOpenWaitlist }) {
  const handleLinkClick = (e, label) => {
    if (label === 'About') {
      e.preventDefault();
      onOpenAbout();
    } else if (label === 'White-label') {
      e.preventDefault();
      onOpenWhiteLabel();
    } else if (label === 'Blog') {
      e.preventDefault();
      onOpenBlog();
    } else if (label === 'SignalQ') {
      e.preventDefault();
      onOpenSignalQ();
    } else if (label === 'Bubble Markets') {
      e.preventDefault();
      onOpenWaitlist();
    }
  };

  return (
    <footer className="bg-[#0e172e] text-white pt-12 pb-8 sm:pt-16 sm:pb-12 border-t border-[#162447] relative overflow-hidden">
      {/* Background accents */}
      <div className="absolute top-0 right-1/3 w-96 h-96 bg-[#162447]/30 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 pb-10 sm:pb-14 border-b border-white/10">
          
          {/* Brand Info & Tagline (5 cols) */}
          <div className="lg:col-span-5 flex flex-col items-start">
            
            {/* Logo Presentation using supplied MTL wm&tagline logo */}
            <div className="flex items-center gap-3 mb-4 sm:mb-5">
              <img
                src="/assets/mtl-monogram-white.png"
                alt="MyTradeLab Flask Monogram"
                className="h-9 sm:h-10 w-auto object-contain"
              />
              <img
                src="/assets/mtl-wm-tagline-white.png"
                alt="MyTradeLab - Trading Solutions"
                className="h-7 sm:h-8 w-auto object-contain"
              />
            </div>

            {/* Tagline */}
            <div className="text-base sm:text-lg font-bold text-[#C9A84C] font-display mb-1.5 sm:mb-2">
              {FOOTER_CONTENT.tagline}
            </div>

            {/* Description */}
            <p className="text-gray-400 text-sm leading-relaxed mb-5 sm:mb-6 max-w-sm">
              {FOOTER_CONTENT.description}
            </p>

            {/* Social Links with Original Brand Icons */}
            <div>
              <div className="text-[11px] sm:text-xs uppercase tracking-wider text-gray-400 font-semibold mb-2.5 sm:mb-3">
                Connect with our community
              </div>
              <div className="flex items-center gap-2.5">
                {FOOTER_CONTENT.socials.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    title={social.name}
                    className="w-9 h-9 rounded-xl bg-white/[0.05] border border-white/10 hover:border-[#C9A84C]/70 hover:bg-[#C9A84C]/10 text-gray-300 hover:text-[#C9A84C] flex items-center justify-center transition-all duration-200 group shadow-xs hover:-translate-y-0.5"
                  >
                    <SocialIcon name={social.name} className="w-4 h-4 transition-transform group-hover:scale-110" />
                  </a>
                ))}
              </div>
            </div>

          </div>

          {/* Navigation Links Columns (7 cols) */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-7 sm:gap-8">
            {FOOTER_CONTENT.columns.map((col, idx) => {
              const isThirdOnMobile = idx === 2;
              return (
                <div
                  key={col.title}
                  className={isThirdOnMobile ? 'col-span-2 sm:col-span-1 pt-5 sm:pt-0 border-t border-white/10 sm:border-t-0' : ''}
                >
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#C9A84C] mb-3 sm:mb-4">
                    {col.title}
                  </h4>
                  <ul
                    className={
                      isThirdOnMobile
                        ? 'grid grid-cols-2 sm:grid-cols-1 gap-x-6 gap-y-2.5 text-sm'
                        : 'space-y-2.5 text-sm'
                    }
                  >
                    {col.links.map((link) => (
                      <li key={link.label}>
                        <a
                          href={link.href}
                          onClick={(e) => handleLinkClick(e, link.label)}
                          className="text-gray-400 hover:text-white transition-colors inline-block py-0.5 sm:py-0"
                        >
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

        </div>

        {/* Risk Note & Regulatory Disclosure */}
        <div className="py-6 sm:py-8 border-b border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4 text-xs text-gray-400">
          <div className="flex items-start sm:items-center gap-2.5">
            <ShieldAlert className="w-4 h-4 text-[#C9A84C] flex-shrink-0 mt-0.5 sm:mt-0" />
            <p className="leading-relaxed">
              <span className="font-semibold text-gray-200">Risk Disclosure:</span>{' '}
              {FOOTER_CONTENT.riskNote}
            </p>
          </div>
          <div className="text-[11px] text-gray-500 whitespace-nowrap pl-6.5 sm:pl-0">
            MRKC Tech FinTech Division
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-5 sm:pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 text-xs text-gray-400 text-center sm:text-left">
          <div>
            {FOOTER_CONTENT.copyright}. All rights reserved.
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-6">
            <a href="#privacy" className="hover:text-gray-200 transition-colors">Privacy Policy</a>
            <span className="text-gray-600">·</span>
            <a href="#terms" className="hover:text-gray-200 transition-colors">Terms of Service</a>
            <span className="text-gray-600">·</span>
            <a href="#disclaimer" className="hover:text-gray-200 transition-colors">Disclaimer</a>
          </div>
        </div>

      </div>
    </footer>
  );
}

