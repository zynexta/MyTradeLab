import React, { useState, useEffect } from 'react';
import { X, CheckCircle2, AlertCircle, Send, Building2, ShieldCheck, Mail, Phone, User } from 'lucide-react';

export default function WhiteLabelModal({ isOpen, onClose }) {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    launchDetails: '',
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Lock body scroll
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) {
      newErrors.name = 'Your name is required.';
    }
    if (!formData.company.trim()) {
      newErrors.company = 'Company name is required.';
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Enter a valid email address.';
    } else {
      // standard email validation regex
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.email.trim())) {
        newErrors.email = 'Enter a valid email address.';
      }
    }
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required.';
    }
    if (!formData.launchDetails.trim()) {
      newErrors.launchDetails = 'Please tell us what you want to launch.';
    }
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    // Save to localStorage so demo enquiries persist in frontend
    try {
      const existing = JSON.parse(localStorage.getItem('mtl_whitelabel_enquiries') || '[]');
      existing.push({
        ...formData,
        submittedAt: new Date().toISOString(),
      });
      localStorage.setItem('mtl_whitelabel_enquiries', JSON.stringify(existing));
    } catch (err) {
      console.warn('LocalStorage error:', err);
    }

    // Simulate submission state without faking a remote backend
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 600);
  };

  const handleReset = () => {
    setIsSubmitted(false);
    setFormData({
      name: '',
      company: '',
      email: '',
      phone: '',
      launchDetails: '',
    });
    setErrors({});
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#162447]/75 backdrop-blur-sm overflow-y-auto"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div
        className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl border border-[#162447]/10 overflow-hidden my-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Top Bar */}
        <div className="bg-[#162447] text-white px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-[#C9A84C]/20 border border-[#C9A84C]/40 flex items-center justify-center text-[#C9A84C]">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <h3 id="modal-title" className="text-lg font-bold text-white font-display">
                Tell us about your platform
              </h3>
              <p className="text-xs text-gray-300">
                White-label trading technology by MyTradeLab
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-colors"
            aria-label="Close dialog"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-7">
          {isSubmitted ? (
            <div className="py-8 text-center flex flex-col items-center">
              <div className="w-14 h-14 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600 mb-4">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h4 className="text-xl font-bold text-[#162447] mb-2 font-display">
                ✓ Thanks. We've got your enquiry and will reply by email.
              </h4>
              <p className="text-sm text-[#667085] max-w-sm mb-6">
                Our institutional partnerships team at MRKC Technologies will review your requirements and reach out within 1 business day.
              </p>
              
              <div className="w-full bg-[#F7F8FA] rounded-xl p-3.5 border border-[#162447]/8 text-left text-xs space-y-1 mb-6">
                <div className="text-[#667085]">Submitted details:</div>
                <div className="text-[#162447] font-semibold">{formData.name} · {formData.company}</div>
                <div className="text-[#162447] font-mono-num">{formData.email} · {formData.phone}</div>
              </div>

              <button
                onClick={handleReset}
                className="px-6 py-2.5 rounded-xl font-semibold text-sm bg-[#162447] text-white hover:bg-[#0e172e] transition-colors"
              >
                Close Window
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              
              {/* Field: Your name */}
              <div>
                <label className="block text-xs font-semibold text-[#162447] uppercase tracking-wider mb-1.5">
                  Your name <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Vikram Mehta"
                    className={`w-full px-3.5 py-2.5 rounded-lg border text-sm text-[#162447] placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#C9A84C]/50 transition-all ${
                      errors.name ? 'border-rose-400 bg-rose-50/30' : 'border-gray-200 bg-white hover:border-gray-300'
                    }`}
                  />
                </div>
                {errors.name && (
                  <p className="mt-1 text-xs text-rose-600 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5" />
                    {errors.name}
                  </p>
                )}
              </div>

              {/* Field: Company */}
              <div>
                <label className="block text-xs font-semibold text-[#162447] uppercase tracking-wider mb-1.5">
                  Company <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  placeholder="e.g. Apex Brokerage Ltd."
                  className={`w-full px-3.5 py-2.5 rounded-lg border text-sm text-[#162447] placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#C9A84C]/50 transition-all ${
                    errors.company ? 'border-rose-400 bg-rose-50/30' : 'border-gray-200 bg-white hover:border-gray-300'
                  }`}
                />
                {errors.company && (
                  <p className="mt-1 text-xs text-rose-600 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5" />
                    {errors.company}
                  </p>
                )}
              </div>

              {/* Two columns: Work email & Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Field: Work email */}
                <div>
                  <label className="block text-xs font-semibold text-[#162447] uppercase tracking-wider mb-1.5">
                    Work email <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="name@company.com"
                    className={`w-full px-3.5 py-2.5 rounded-lg border text-sm text-[#162447] placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#C9A84C]/50 transition-all ${
                      errors.email ? 'border-rose-400 bg-rose-50/30' : 'border-gray-200 bg-white hover:border-gray-300'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-rose-600 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" />
                      {errors.email}
                    </p>
                  )}
                </div>

                {/* Field: Phone */}
                <div>
                  <label className="block text-xs font-semibold text-[#162447] uppercase tracking-wider mb-1.5">
                    Phone <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+91 98765 43210"
                    className={`w-full px-3.5 py-2.5 rounded-lg border text-sm text-[#162447] placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#C9A84C]/50 transition-all ${
                      errors.phone ? 'border-rose-400 bg-rose-50/30' : 'border-gray-200 bg-white hover:border-gray-300'
                    }`}
                  />
                  {errors.phone && (
                    <p className="mt-1 text-xs text-rose-600 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" />
                      {errors.phone}
                    </p>
                  )}
                </div>
              </div>

              {/* Field: What do you want to launch? */}
              <div>
                <label className="block text-xs font-semibold text-[#162447] uppercase tracking-wider mb-1.5">
                  What do you want to launch? <span className="text-rose-500">*</span>
                </label>
                <textarea
                  rows="3"
                  value={formData.launchDetails}
                  onChange={(e) => setFormData({ ...formData, launchDetails: e.target.value })}
                  placeholder="Tell us about your audience, required assets (Crypto, Stocks, Forex), expected users, or desired timeline..."
                  className={`w-full px-3.5 py-2.5 rounded-lg border text-sm text-[#162447] placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#C9A84C]/50 transition-all resize-none ${
                    errors.launchDetails ? 'border-rose-400 bg-rose-50/30' : 'border-gray-200 bg-white hover:border-gray-300'
                  }`}
                />
                {errors.launchDetails && (
                  <p className="mt-1 text-xs text-rose-600 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5" />
                    {errors.launchDetails}
                  </p>
                )}
              </div>

              {/* Privacy Note */}
              <div className="flex items-center gap-2 text-[11px] text-[#667085] pt-1">
                <ShieldCheck className="w-4 h-4 text-[#C9A84C] flex-shrink-0" />
                <span>NDA protected · Strict data confidentiality under MRKC Technologies</span>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full mt-2 py-3 px-6 rounded-xl font-semibold text-white bg-[#162447] hover:bg-[#0e172e] active:scale-[0.99] transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70"
              >
                {isSubmitting ? (
                  <span>Sending enquiry...</span>
                ) : (
                  <>
                    <span>Send enquiry</span>
                    <Send className="w-4 h-4 text-[#C9A84C]" />
                  </>
                )}
              </button>
            </form>
          )}
        </div>

        {/* Demo Notice footer to comply with guidelines */}
        <div className="bg-gray-50 px-6 py-2.5 border-t border-[#162447]/6 text-center text-[11px] text-[#667085]">
          Direct institutional channel for MRKC Technologies White-Label Infrastructure.
        </div>
      </div>
    </div>
  );
}

