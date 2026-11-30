import React, { useEffect } from 'react';
import { X, Building2, ShieldCheck, Cpu, Globe2, Sparkles, CheckCircle2 } from 'lucide-react';
import { BRAND } from '../data/content';

export default function AboutModal({ isOpen, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#162447]/75 backdrop-blur-sm overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-xl bg-white rounded-2xl shadow-2xl border border-[#162447]/10 overflow-hidden my-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-[#162447] text-white p-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src="/assets/mtl-monogram-white.png"
              alt="MyTradeLab Flask"
              className="h-10 w-auto"
            />
            <div>
              <h3 className="font-display font-bold text-lg text-white">
                About MyTradeLab
              </h3>
              <p className="text-xs text-gray-300">
                A Division of {BRAND.legalCompany}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-gray-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 sm:p-7 space-y-6">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-[#C9A84C] mb-1">
              Our Vision
            </div>
            <h4 className="font-display font-bold text-xl text-[#162447] mb-2">
              Democratizing institutional trading technology
            </h4>
            <p className="text-sm text-[#667085] leading-relaxed">
              MyTradeLab was built with one goal: to replace fragmented, clunky legacy trading tools with a cohesive, high-speed trading laboratory. From our flagship SignalQ engine to our visual Bubble Markets heatmaps, we empower traders with mathematical edge and high-probability setups.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-[#F7F8FA] border border-[#162447]/8">
              <div className="flex items-center gap-2 mb-1.5 text-sm font-bold text-[#162447]">
                <Cpu className="w-4 h-4 text-[#C9A84C]" />
                Proprietary Logic
              </div>
              <p className="text-xs text-[#667085] leading-relaxed">
                Backtested across 7+ years of market regime shifts in Crypto, Equities, and FX.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#F7F8FA] border border-[#162447]/8">
              <div className="flex items-center gap-2 mb-1.5 text-sm font-bold text-[#162447]">
                <ShieldCheck className="w-4 h-4 text-[#C9A84C]" />
                Institutional Standard
              </div>
              <p className="text-xs text-[#667085] leading-relaxed">
                Engineered for 99.98% uptime with low-latency WebSocket infrastructure.
              </p>
            </div>
          </div>

          <div className="border-t border-gray-100 pt-5">
            <div className="text-xs font-semibold text-[#162447] mb-2">Corporate Identity:</div>
            <div className="text-xs text-[#667085] space-y-1">
              <div><span className="font-medium text-[#162447]">Entity:</span> {BRAND.legalCompany}</div>
              <div><span className="font-medium text-[#162447]">Official Website:</span> {BRAND.domain}</div>
              <div><span className="font-medium text-[#162447]">Focus:</span> SaaS FinTech Infrastructure & Algorithmic Trading Systems</div>
            </div>
          </div>

          <div className="pt-2 flex justify-end">
            <button
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl font-semibold text-sm bg-[#162447] text-white hover:bg-[#0e172e] transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

