import React, { useState, useEffect } from 'react';
import {
  X,
  Zap,
  TrendingUp,
  Shield,
  Layers,
  Send,
  CheckCircle2,
  Bell,
  ArrowUpRight,
  Clock,
  Sparkles,
} from 'lucide-react';

export default function SignalQModal({ isOpen, onClose, onStartFree }) {
  const [activeTab, setActiveTab] = useState('crypto');

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const sampleSignals = {
    crypto: {
      pair: 'BTC / USDT',
      type: 'BUY / LONG',
      price: '$93,820.00',
      tp1: '$95,400.00',
      tp2: '$97,200.00',
      sl: '$92,400.00',
      riskReward: '1 : 2.6',
      timeframe: '15m Breakout',
      indicators: 'EMA 20/50 Bullish Crossover · RSI 62.4 · Volume +42%',
      confidence: '94%',
      status: 'Active · Target 1 Achieved',
    },
    forex: {
      pair: 'EUR / USD',
      type: 'BUY / LONG',
      price: '1.0842',
      tp1: '1.0910',
      tp2: '1.0965',
      sl: '1.0805',
      riskReward: '1 : 3.3',
      timeframe: '1H London Session',
      indicators: 'Liquidity sweep at 1.0820 · Higher low structure',
      confidence: '91%',
      status: 'Active · In Profit (+38 pips)',
    },
    stocks: {
      pair: 'NIFTY 50 (Index)',
      type: 'CALL / LONG',
      price: '24,250.00',
      tp1: '24,420.00',
      tp2: '24,580.00',
      sl: '24,140.00',
      riskReward: '1 : 3.0',
      timeframe: 'Daily Gap & Go',
      indicators: 'Institutional block order cluster · PCR 1.34',
      confidence: '89%',
      status: 'Triggered · Approaching Target 1',
    },
  };

  const signal = sampleSignals[activeTab];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#162447]/75 backdrop-blur-sm overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-[#162447]/10 overflow-hidden my-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-[#162447] text-white p-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#C9A84C]/20 border border-[#C9A84C]/40 flex items-center justify-center text-[#C9A84C]">
              <Zap className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-display font-bold text-lg text-white">
                  SignalQ Engine Architecture
                </h3>
                <span className="text-[10px] font-bold bg-emerald-500 text-white px-2 py-0.5 rounded">
                  LIVE ENGINE
                </span>
              </div>
              <p className="text-xs text-gray-300">
                Multi-asset algorithmic signal generation with precision risk metrics
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-gray-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Asset Switcher */}
        <div className="px-6 pt-5 pb-3 bg-[#F7F8FA] border-b border-[#162447]/8 flex items-center gap-2">
          <span className="text-xs font-semibold text-[#667085] mr-2">Asset Class:</span>
          {[
            { id: 'crypto', label: 'Crypto (BTC)' },
            { id: 'forex', label: 'Forex (EUR/USD)' },
            { id: 'stocks', label: 'Equities (NIFTY 50)' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                activeTab === tab.id
                  ? 'bg-[#162447] text-white shadow-xs'
                  : 'bg-white text-[#667085] hover:text-[#162447] border border-gray-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Signal Breakdown */}
        <div className="p-6">
          <div className="bg-white rounded-xl border border-[#162447]/10 p-5 shadow-sm mb-6">
            <div className="flex items-center justify-between pb-4 border-b border-gray-100 mb-4">
              <div className="flex items-center gap-3">
                <span className="text-lg font-bold text-[#162447]">{signal.pair}</span>
                <span className="text-xs font-bold px-2.5 py-1 rounded bg-emerald-500 text-white font-mono-num">
                  {signal.type}
                </span>
                <span className="text-xs text-[#667085] hidden sm:inline">{signal.timeframe}</span>
              </div>
              <div className="flex items-center gap-1.5 text-xs font-bold text-[#162447] bg-[#C9A84C]/15 px-2.5 py-1 rounded border border-[#C9A84C]/30">
                <Sparkles className="w-3.5 h-3.5 text-[#C9A84C]" />
                {signal.confidence} Confidence
              </div>
            </div>

            {/* Metrics Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono-num text-xs mb-4">
              <div className="bg-[#F7F8FA] p-3 rounded-lg border border-gray-100">
                <span className="text-[10px] text-[#667085] block font-sans">Entry Price</span>
                <span className="font-bold text-sm text-[#162447]">{signal.price}</span>
              </div>
              <div className="bg-[#F7F8FA] p-3 rounded-lg border border-gray-100">
                <span className="text-[10px] text-[#667085] block font-sans">Take Profit 1</span>
                <span className="font-bold text-sm text-emerald-600">{signal.tp1}</span>
              </div>
              <div className="bg-[#F7F8FA] p-3 rounded-lg border border-gray-100">
                <span className="text-[10px] text-[#667085] block font-sans">Take Profit 2</span>
                <span className="font-bold text-sm text-emerald-700">{signal.tp2}</span>
              </div>
              <div className="bg-[#F7F8FA] p-3 rounded-lg border border-gray-100">
                <span className="text-[10px] text-[#667085] block font-sans">Stop Loss</span>
                <span className="font-bold text-sm text-rose-600">{signal.sl}</span>
              </div>
            </div>

            {/* Technical Confluence */}
            <div className="bg-gray-50 rounded-lg p-3 text-xs text-[#162447] flex items-center justify-between">
              <div>
                <span className="font-semibold">Technical Confluence: </span>
                <span className="text-[#667085]">{signal.indicators}</span>
              </div>
              <span className="font-mono-num font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                R:R {signal.riskReward}
              </span>
            </div>
          </div>

          {/* Delivery Channels */}
          <div className="mb-6">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#162447] mb-3">
              Instant Delivery Channels
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="flex items-center gap-3 p-3 rounded-xl border border-gray-200 bg-[#F7F8FA]">
                <div className="w-8 h-8 rounded-lg bg-[#0088cc] flex items-center justify-center text-white flex-shrink-0">
                  <Send className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-bold text-[#162447]">Telegram VIP Alerts</div>
                  <div className="text-[#667085]">Instant bot notifications with 1-click charts</div>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 rounded-xl border border-gray-200 bg-[#F7F8FA]">
                <div className="w-8 h-8 rounded-lg bg-[#162447] flex items-center justify-center text-[#C9A84C] flex-shrink-0">
                  <Bell className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-bold text-[#162447]">Push & In-App Alerts</div>
                  <div className="text-[#667085]">Desktop browser & mobile native push</div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Action */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-gray-100">
            <div className="text-[11px] text-[#667085]">
              * Sample signal visualization for architecture review. Not investment advice.
            </div>
            <button
              onClick={() => {
                onClose();
                onStartFree();
              }}
              className="w-full sm:w-auto px-6 py-2.5 rounded-xl font-semibold text-sm bg-[#162447] text-white hover:bg-[#0e172e] transition-colors"
            >
              Start Free Trial →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

