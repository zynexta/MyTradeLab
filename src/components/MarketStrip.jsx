import React from 'react';
import { HERO_CONTENT } from '../data/content';

export default function MarketStrip() {
  return (
    <div className="w-full flex items-center justify-center py-1 sm:py-1.5">
      <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-6 text-sm">
        {/* Label */}
        <span className="text-[#63718B] font-medium text-sm sm:text-base">
          {HERO_CONTENT.coverageLabel}
        </span>

        {/* Divider */}
        <span className="text-gray-300 hidden sm:inline text-lg font-light">|</span>

        {/* Crypto Category */}
        <div className="inline-flex items-center gap-2">
          <div className="w-6 h-6 rounded-full bg-[#F7931A] flex items-center justify-center text-white text-xs font-bold shadow-xs">
            ₿
          </div>
          <span className="font-semibold text-[#17264D] text-sm sm:text-base">
            Crypto
          </span>
        </div>

        {/* Divider */}
        <span className="text-gray-300 hidden sm:inline text-lg font-light">|</span>

        {/* Forex Category */}
        <div className="inline-flex items-center gap-2">
          <div className="w-6 h-6 rounded-full bg-[#2563EB] flex items-center justify-center text-white text-[10px] font-bold shadow-xs tracking-tighter">
            €$
          </div>
          <span className="font-semibold text-[#17264D] text-sm sm:text-base">
            Forex
          </span>
        </div>
      </div>
    </div>
  );
}
