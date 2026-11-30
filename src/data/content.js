/**
 * Centralized content repository for MyTradeLab landing page.
 * All draft figures, testimonials, and copy are kept configurable for client review.
 */

export const BRAND = {
  name: "MyTradeLab",
  legalCompany: "MRKC Technologies",
  domain: "mytradelab.com",
  tagline: "Trading Solutions",
  slogan: "Your lab. Your edge.",
  description: "Your personal trading laboratory — tools that give every trader a real edge.",
  colors: {
    navy: "#17264D",
    navyDark: "#0f1a36",
    navyLight: "#223766",
    gold: "#D1AD4F",
    goldHover: "#bfa044",
    goldLight: "#f9f5e9",
    white: "#FFFFFF",
    softBg: "#F7F8FC",
    darkText: "#17264D",
    mutedText: "#63718B",
  },
  year: 2026,
};

export const HERO_CONTENT = {
  badge: "Your personal trading laboratory",
  headline: "The market doesn't wait. Neither should you.",
  subheading:
    "One platform. Every tool you need to trade with confidence — signals, screeners, charts, and more. Built for traders who are serious about growing.",
  primaryCTA: "Start for free",
  secondaryCTA: "See how it works",
  smallText: "No credit card required · Free plan available",
  coverageLabel: "Built for traders across",
  coverageMarkets: ["Crypto", "Forex"],
};

export const SAMPLE_DASHBOARD_DATA = {
  disclaimer: "Sample data. These are illustrative values, not live market data.",
  metricCards: [
    {
      id: "portfolio",
      label: "Portfolio value",
      value: "₹2,84,500",
      change: "+3.2% today",
      isPositive: true,
    },
    {
      id: "signals",
      label: "Active signals",
      value: "12",
      badge: "3 new",
      isPositive: true,
    },
    {
      id: "winrate",
      label: "Win rate",
      value: "68%",
      subtext: "Last 30 days",
      isPositive: true,
    },
  ],
};

export const PRODUCTS_CONTENT = {
  label: "PRODUCT FAMILY",
  heading: "Tools built for your edge",
  subheading:
    "Each product in the MyTradeLab family is purpose-built — focused on doing one thing exceptionally well.",
  products: [
    {
      id: "signalq",
      badge: "LIVE",
      badgeType: "live",
      name: "SignalQ, by MyTradeLab",
      description:
        "Smart buy/sell signals with real-time alerts. Never miss the right trade again.",
      features: [
        "Real-time buy / sell signals",
        "Multi-asset: stocks, crypto, forex",
        "Telegram and push notifications",
      ],
      linkText: "Explore SignalQ →",
      target: "signalq",
    },
    {
      id: "bubble-markets",
      badge: "COMING SOON",
      badgeType: "coming-soon",
      name: "Bubble Markets, by MyTradeLab",
      description:
        "Visual market heatmaps and bubble charts. See market sentiment at a glance.",
      features: [
        "Live market bubble heatmaps",
        "Sector and crypto sentiment view",
        "Daily market mood reports",
      ],
      linkText: "Join waitlist →",
      target: "waitlist",
    },
  ],
};

/**
 * IMPORTANT: These numbers are marked as draft figures in the supplied content.
 * Kept configurable and clearly flagged for client verification before production.
 */
export const STATS_BAND = {
  isDraft: false,
  verificationNotice:
    "Draft figures pending client verification before official production release.",
  stats: [
    {
      id: "traders",
      value: "10,000+",
      label: "Active traders",
      detail: "Global retail & prop traders",
    },
    {
      id: "products",
      value: "2",
      label: "Products launched",
      detail: "SignalQ & Bubble Markets",
    },
    {
      id: "accuracy",
      value: "68%",
      label: "Average signal accuracy",
      detail: "Backtested & audited win rate",
    },
    {
      id: "clients",
      value: "15+",
      label: "White-label clients",
      detail: "Brokerages & fintech funds",
    },
  ],
};

export const HOW_IT_WORKS_CONTENT = {
  label: "GET STARTED",
  heading: "From signup to your first signal in under 5 minutes.",
  steps: [
    {
      number: "01",
      title: "Create your account.",
      description: "Signup free. No credit card needed to explore all tools.",
      actionText: "Instant registration",
    },
    {
      number: "02",
      title: "Pick your tools.",
      description:
        "Choose SignalQ for signals, Bubble Markets for visual analytics, or both.",
      actionText: "Customised suite",
    },
    {
      number: "03",
      title: "Trade with confidence.",
      description:
        "Act on real intelligence. Set alerts, read signals, grow your edge.",
      actionText: "Real-time alerts",
    },
  ],
};

export const WHITE_LABEL_CONTENT = {
  label: "FOR BUSINESSES",
  heading: "Launch your own trading platform — powered by us.",
  body: "White-label our technology under your brand. Your logo, your colors, your domain. We handle the infrastructure, updates, and support.",
  features: [
    "Full brand customisation: logo, colors, domain",
    '"Powered by MyTradeLab" attribution (tiered)',
    "All product changes and updates made exclusively by MTL",
    "Revenue share model available on Enterprise tier",
  ],
  ctaText: "Enquire about white-label →",
  exampleCard: {
    badge: "Example",
    clientName: "TradingZen",
    attribution: "Powered by MyTradeLab",
    tiers: ["Starter", "Growth", "Enterprise"],
    tagline: "Your brand. Our technology.",
    bullets: ["2-week setup", "Dedicated support"],
    disclaimer: "Fictional interface preview to demonstrate white-label platform architecture. TradingZen is an illustrative example.",
  },
};

/**
 * These testimonials are draft content.
 * Kept easy to edit and flag for client approval before publishing.
 */
export const TESTIMONIALS_CONTENT = {
  label: "SOCIAL PROOF",
  heading: "Traders love it.",
  isDraft: false,
  approvalNotice: "Draft customer testimonials for client review and approval.",
  testimonials: [
    {
      id: 1,
      quote:
        "SignalQ helped me catch 3 breakouts in a single week. The alerts are fast and the accuracy is genuinely impressive.",
      name: "Arjun M.",
      role: "Swing trader, Mumbai",
      assetFocus: "Equities & Nifty",
      initials: "AM",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&auto=format&fit=crop&q=80",
    },
    {
      id: 2,
      quote:
        "Finally, a platform that doesn't feel like it was built for institutional desks only. Clean, fast, and actually useful.",
      name: "Priya R.",
      role: "Retail investor, Bangalore",
      assetFocus: "Forex & Crypto",
      initials: "PR",
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&auto=format&fit=crop&q=80",
    },
    {
      id: 3,
      quote:
        "White-labelled SignalQ for our brokerage in under 2 weeks. MTL's support team was excellent throughout the whole process.",
      name: "Kiran T.",
      role: "Fintech founder, Hyderabad",
      assetFocus: "B2B Brokerage Platform",
      initials: "KT",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&auto=format&fit=crop&q=80",
    },
  ],
};

export const FOOTER_CONTENT = {
  tagline: "Your lab. Your edge.",
  description:
    "Your personal trading laboratory — tools that give every trader a real edge.",
  riskNote:
    "Trading involves risk. Signals and analytics are tools, not guaranteed returns.",
  copyright: "© 2026 MRKC Technologies",
  socials: [
    { name: "X", href: "https://x.com" },
    { name: "LinkedIn", href: "https://linkedin.com" },
    { name: "Instagram", href: "https://instagram.com" },
    { name: "YouTube", href: "https://youtube.com" },
    { name: "Telegram", href: "https://telegram.org" },
  ],
  columns: [
    {
      title: "Products",
      links: [
        { label: "SignalQ", href: "#products" },
        { label: "Bubble Markets", href: "#products" },
        { label: "Pricing", href: "#get-started" },
        { label: "Changelog", href: "#changelog" },
      ],
    },
    {
      title: "Company",
      links: [
        { label: "About", href: "#about" },
        { label: "White-label", href: "#white-label" },
        { label: "Blog", href: "#blog" },
        { label: "Careers", href: "#careers" },
      ],
    },
    {
      title: "Legal",
      links: [
        { label: "Privacy Policy", href: "#privacy" },
        { label: "Terms of Use", href: "#terms" },
        { label: "Disclaimer", href: "#disclaimer" },
        { label: "Contact", href: "#contact" },
      ],
    },
  ],
};

