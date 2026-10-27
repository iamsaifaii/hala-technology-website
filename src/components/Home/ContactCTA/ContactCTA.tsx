'use client';

import { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowRight, Check, Loader2, Sparkles, X, ShieldCheck } from 'lucide-react';
import ReCAPTCHA from 'react-google-recaptcha';

// Reusable SVG for the Smiley Face (Pure Black & White branding)
const SmileyFace = ({ className, eyeColor = '#000' }: { className?: string; eyeColor?: string }) => (
  <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={`w-full h-full ${className}`}>
    <path d="M30 40 C30 35 38 35 38 40" stroke={eyeColor} strokeWidth="6" strokeLinecap="round" />
    <path d="M62 40 C62 35 70 35 70 40" stroke={eyeColor} strokeWidth="6" strokeLinecap="round" />
    <path d="M25 55 Q50 80 75 55" stroke={eyeColor} strokeWidth="6" strokeLinecap="round" />
  </svg>
);

// Synthesize pleasant check chime sound effect via Web Audio API
const playSuccessSound = () => {
  try {
    const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();

    const osc1 = ctx.createOscillator();
    const gain1 = ctx.createGain();
    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(659.25, ctx.currentTime);
    gain1.gain.setValueAtTime(0.15, ctx.currentTime);
    gain1.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.3);
    osc1.connect(gain1);
    gain1.connect(ctx.destination);
    osc1.start(ctx.currentTime);
    osc1.stop(ctx.currentTime + 0.3);

    const osc2 = ctx.createOscillator();
    const gain2 = ctx.createGain();
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(987.77, ctx.currentTime + 0.1);
    gain2.gain.setValueAtTime(0.2, ctx.currentTime + 0.1);
    gain2.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.5);
    osc2.connect(gain2);
    gain2.connect(ctx.destination);
    osc2.start(ctx.currentTime + 0.1);
    osc2.stop(ctx.currentTime + 0.5);
  } catch {
    // Audio autoplay restrictions fallback
  }
};

const SERVICE_OPTIONS = [
  'Digital Marketing & SEO',
  'Google & Social Media Ads (PPC)',
  'Social Media Management (SMM)',
  'Web App & Website Development',
  'Brand Strategy & Corporate Identity',
  'Video Editing & Content Creation',
  'AI Agents & Automation',
  'WhatsApp Marketing Automation',
  'Other Strategic Consultation',
];

const BUDGET_OPTIONS = [
  '< 3,500 AED',
  '3,500 AED - 18,000 AED',
  '18,000 AED - 35,000 AED',
  '> 35,000 AED',
];

export default function ContactCTA({
  contained = false,
  formOnly = false,
  initialEmail = '',
}: {
  contained?: boolean;
  formOnly?: boolean;
  initialEmail?: string;
}) {
  const router = useRouter();
  const recaptchaRef = useRef<ReCAPTCHA>(null);
  const recaptchaSiteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY || '6LeIxAcTAAAAAJcZVRqyHh71UMIEGNQ_MXjiZKhI';

  const [formData, setFormData] = useState({
    name: '',
    email: initialEmail,
    phone: '',
    service: SERVICE_OPTIONS[0],
    budget: '',
    message: '',
  });

  const [captchaToken, setCaptchaToken] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  // Sync initialEmail if supplied from parent hero form
  useEffect(() => {
    if (initialEmail) {
      setFormData(prev => ({ ...prev, email: initialEmail }));
    }
  }, [initialEmail]);

  // Lock body scroll when rendered inside an interactive popup modal
  useEffect(() => {
    if (formOnly) {
      const originalOverflow = document.body.style.overflow;
      document.body.style.setProperty('overflow', 'hidden', 'important');
      return () => {
        document.body.style.overflow = originalOverflow;
      };
    }
  }, [formOnly]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!captchaToken) {
      setErrorMsg('Please verify you are human by checking the reCAPTCHA box.');
      return;
    }

    setErrorMsg('');
    setIsSubmitting(true);

    try {
      const res = await fetch('/api/book', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          phone: formData.phone.trim(),
          service: formData.service,
          budget: formData.budget,
          message: formData.message.trim(),
          captchaToken,
          pageUrl: typeof window !== 'undefined' ? window.location.href : '',
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to submit consultation request');
      }

      playSuccessSound();
      setShowSuccessModal(true);
    } catch (err: any) {
      setErrorMsg(err.message || 'Something went wrong. Please try again or reach out to Contact@halatechnology.ae');
      if (recaptchaRef.current) recaptchaRef.current.reset();
      setCaptchaToken(null);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResetForm = () => {
    setShowSuccessModal(false);
    setFormData({
      name: '',
      email: '',
      phone: '',
      service: SERVICE_OPTIONS[0],
      budget: '',
      message: '',
    });
    setCaptchaToken(null);
    if (recaptchaRef.current) recaptchaRef.current.reset();
    if (formOnly) {
      router.push('/thank-you');
    }
  };

  // The actual Form Card (used standalone in modal or embedded in landing section)
  const formCard = (
    <div className="w-full max-w-[500px] bg-[#141414] border border-[#262626] rounded-2xl sm:rounded-3xl p-5 sm:p-7 shadow-2xl relative">
      <div className="mb-5">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#007FFF]/10 border border-[#007FFF]/30 text-[#007FFF] text-[11px] font-semibold tracking-wide uppercase mb-2">
          <Sparkles className="w-3.5 h-3.5" />
          Free 15-Min Strategy Session
        </div>
        <h3 className="font-jakarta text-xl sm:text-2xl font-bold text-white tracking-tight">
          Request a Consultation
        </h3>
        <p className="text-white/60 text-xs sm:text-sm mt-1 leading-relaxed">
          Tell us about your brand goals. Our experts will analyze your market and respond within 24 hours.
        </p>
      </div>

      <form
        id="contact-form"
        name="contact-form"
        data-form-name="Consultation Request Form"
        data-formid="contact-form"
        data-title="Consultation Request Form"
        aria-label="Consultation Request Form"
        onSubmit={handleSubmit}
        className="flex flex-col gap-3.5"
      >
        {/* Full Name */}
        <div className="flex flex-col gap-1">
          <label htmlFor="contact-name" className="text-xs font-semibold text-white/90">
            Full Name <span className="text-[#007FFF]">*</span>
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder="e.g. Saif Al-Mansoor"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full bg-[#1C1C1C] border border-[#2D2D2D] rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-white focus:border-[#007FFF] focus:outline-none transition-colors placeholder:text-white/30"
          />
        </div>

        {/* Work Email & Phone Number Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="flex flex-col gap-1">
            <label htmlFor="contact-email" className="text-xs font-semibold text-white/90">
              Work Email <span className="text-[#007FFF]">*</span>
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="you@company.com"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full bg-[#1C1C1C] border border-[#2D2D2D] rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-white focus:border-[#007FFF] focus:outline-none transition-colors placeholder:text-white/30"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="contact-phone" className="text-xs font-semibold text-white/90">
              Phone / WhatsApp <span className="text-[#007FFF]">*</span>
            </label>
            <input
              id="contact-phone"
              name="phone"
              type="tel"
              required
              autoComplete="tel"
              placeholder="+971 50 123 4567"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="w-full bg-[#1C1C1C] border border-[#2D2D2D] rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-white focus:border-[#007FFF] focus:outline-none transition-colors placeholder:text-white/30"
            />
          </div>
        </div>

        {/* Service Interested In */}
        <div className="flex flex-col gap-1">
          <label htmlFor="contact-service" className="text-xs font-semibold text-white/90">
            Service Interested In <span className="text-[#007FFF]">*</span>
          </label>
          <select
            id="contact-service"
            name="service"
            required
            value={formData.service}
            onChange={(e) => setFormData({ ...formData, service: e.target.value })}
            className="w-full bg-[#1C1C1C] border border-[#2D2D2D] rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-white focus:border-[#007FFF] focus:outline-none transition-colors cursor-pointer"
          >
            {SERVICE_OPTIONS.map((opt) => (
              <option key={opt} value={opt} className="bg-[#1C1C1C] text-white">
                {opt}
              </option>
            ))}
          </select>
        </div>

        {/* Estimated Budget */}
        <div className="flex flex-col gap-1">
          <label htmlFor="contact-budget" className="text-xs font-semibold text-white/90">
            Estimated Budget
          </label>
          <select
            id="contact-budget"
            name="budget"
            value={formData.budget}
            onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
            className="w-full bg-[#1C1C1C] border border-[#2D2D2D] rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-white focus:border-[#007FFF] focus:outline-none transition-colors cursor-pointer"
          >
            <option value="" className="bg-[#1C1C1C] text-white/50">
              Select an estimated budget (optional)
            </option>
            {BUDGET_OPTIONS.map((b) => (
              <option key={b} value={b} className="bg-[#1C1C1C] text-white">
                {b}
              </option>
            ))}
          </select>
        </div>

        {/* Message / Brief */}
        <div className="flex flex-col gap-1">
          <label htmlFor="contact-message" className="text-xs font-semibold text-white/90">
            Project Brief / Message
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={2}
            placeholder="Tell us about your objectives, current challenges, or timeline..."
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            className="w-full bg-[#1C1C1C] border border-[#2D2D2D] rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-white focus:border-[#007FFF] focus:outline-none transition-colors placeholder:text-white/30 resize-none"
          />
        </div>

        {/* Google reCAPTCHA v2 */}
        <div className="pt-1 flex flex-col items-center sm:items-start">
          <div className="transform scale-[0.88] sm:scale-100 origin-center sm:origin-left">
            <ReCAPTCHA
              ref={recaptchaRef}
              sitekey={recaptchaSiteKey}
              onChange={(token) => {
                setCaptchaToken(token);
                setErrorMsg('');
              }}
              onExpired={() => {
                setCaptchaToken(null);
                setErrorMsg('reCAPTCHA expired. Please check the box again.');
              }}
              onError={() => {
                setCaptchaToken(null);
                setErrorMsg('reCAPTCHA network error. Please try again.');
              }}
              theme="dark"
            />
          </div>
        </div>

        {/* Error notification */}
        {errorMsg && (
          <p className="text-red-400 bg-red-950/40 border border-red-800/50 text-[12px] text-center font-medium py-2 px-3 rounded-lg animate-in fade-in">
            {errorMsg}
          </p>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          data-submission-type="submit"
          disabled={isSubmitting}
          className="mt-1 w-full bg-[#007FFF] hover:bg-[#0066CC] active:scale-[0.98] text-white font-bold text-sm py-3.5 px-6 rounded-xl transition-all duration-200 flex items-center justify-center gap-2 shadow-lg shadow-[#007FFF]/30 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer border-none"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin text-white" />
              <span>Transmitting Request...</span>
            </>
          ) : (
            <>
              <span>Request Free Consultation</span>
              <ArrowRight className="w-4 h-4 stroke-[2.5]" />
            </>
          )}
        </button>

        <p className="text-white/40 text-[11px] text-center flex items-center justify-center gap-1.5 pt-1">
          <ShieldCheck className="w-3.5 h-3.5 text-white/50" />
          <span>Your information is protected under strict confidentiality.</span>
        </p>
      </form>
    </div>
  );

  // If used inside Hero modal popup
  if (formOnly) {
    return (
      <>
        {formCard}

        {/* Success Modal */}
        {showSuccessModal && (
          <div className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200">
            <div className="bg-[#141414] border border-[#2D2D2D] rounded-3xl p-6 sm:p-8 max-w-[420px] w-full text-center flex flex-col items-center relative animate-in zoom-in-95 duration-200 shadow-2xl">
              <button
                type="button"
                onClick={handleResetForm}
                className="absolute top-4 right-4 text-white/50 hover:text-white p-1 rounded-full hover:bg-white/10 transition-colors border-none cursor-pointer"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="w-16 h-16 bg-[#007FFF] text-white rounded-full flex items-center justify-center mb-5 shadow-lg shadow-[#007FFF]/30">
                <Check className="w-8 h-8 text-white stroke-[3]" />
              </div>

              <h3 className="text-2xl font-bold text-white mb-2">Request Received!</h3>
              <p className="text-white/70 text-xs sm:text-sm max-w-[320px] leading-relaxed mb-6 font-medium">
                Thank you, {formData.name || 'there'}. Our strategic team has received your inquiry and will reach out to you within 24 hours.
              </p>

              <button
                type="button"
                onClick={handleResetForm}
                className="w-full bg-white text-black font-bold py-3.5 rounded-xl hover:bg-[#e5e5e5] transition-colors text-sm cursor-pointer border-none"
              >
                Done
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  // Full Landing Page CTA Section
  const innerContent = (
    <div className="w-full max-w-[1200px] flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-14">
      {/* Left Column: Playful Brand Hook & Statement */}
      <div className="flex flex-col items-center lg:items-start text-center lg:text-left max-w-[500px]">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-white/90 text-xs font-semibold mb-6">
          <span className="w-2 h-2 rounded-full bg-[#007FFF] animate-pulse" />
          Dubai &amp; UAE Strategic Partner
        </div>

        <h2 className="font-jakarta font-bold text-[34px] sm:text-[46px] md:text-[54px] lg:text-[60px] leading-[1.08] tracking-tight text-white mb-4">
          Ready to scale your brand?
        </h2>

        <p className="text-white/70 text-sm sm:text-base md:text-lg max-w-[420px] leading-relaxed font-medium mb-8">
          Request a consultation with our digital strategists and discover bespoke growth models tailored for your market.
        </p>

        {/* Smileys Cluster Branding Element */}
        <div className="hidden sm:block relative mt-4 h-[140px] w-full max-w-[400px] scale-90 lg:scale-100 origin-center lg:origin-left select-none pointer-events-none">
          <div className="absolute bottom-0 left-0 w-24 h-24 rounded-full bg-white flex items-center justify-center z-10 border border-[#222]">
            <SmileyFace className="w-12 h-12 -rotate-[15deg]" />
          </div>
          <div className="absolute bottom-8 left-12 w-24 h-24 rounded-full bg-[#1A1A1A] flex items-center justify-center z-0 border border-[#333]">
            <SmileyFace className="w-12 h-12 rotate-[10deg]" eyeColor="#FFF" />
          </div>
          <div className="absolute -bottom-3 left-24 w-20 h-20 rounded-full bg-[#007FFF] flex items-center justify-center z-20 border-2 border-white/40 shadow-lg shadow-[#007FFF]/40">
            <SmileyFace className="w-10 h-10 rotate-[20deg]" eyeColor="#FFF" />
          </div>
          <div className="absolute bottom-12 left-32 w-16 h-16 rounded-full bg-white flex items-center justify-center z-30 border border-[#222]">
            <SmileyFace className="w-8 h-8" />
          </div>
          <div className="absolute bottom-0 left-44 w-20 h-20 rounded-full bg-[#1A1A1A] flex items-center justify-center z-10 border border-[#333]">
            <SmileyFace className="w-10 h-10 -rotate-[10deg]" eyeColor="#FFF" />
          </div>
        </div>
      </div>

      {/* Right Column: Form Card */}
      <div className="w-full flex justify-center lg:justify-end">
        {formCard}
      </div>
    </div>
  );

  return (
    <>
      {contained ? (
        <section className="bg-white w-full px-3 sm:px-8 md:px-12 lg:px-16 py-8 md:py-16 flex justify-center">
          <div className="w-full bg-[#000000] text-white rounded-[24px] sm:rounded-[36px] md:rounded-[44px] px-4 sm:px-8 md:px-12 py-8 md:py-14 relative overflow-hidden flex justify-center border border-[#222222]">
            {innerContent}
          </div>
        </section>
      ) : (
        <section className="bg-[#000000] text-white w-full py-10 md:py-16 px-4 sm:px-6 md:px-8 lg:px-12 overflow-hidden flex items-center justify-center border-t border-[#111111]">
          {innerContent}
        </section>
      )}

      {/* Landing Page Success Modal */}
      {showSuccessModal && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-[#141414] border border-[#2D2D2D] rounded-3xl p-6 sm:p-8 max-w-[420px] w-full text-center flex flex-col items-center relative animate-in zoom-in-95 duration-200 shadow-2xl">
            <button
              type="button"
              onClick={handleResetForm}
              className="absolute top-4 right-4 text-white/50 hover:text-white p-1 rounded-full hover:bg-white/10 transition-colors border-none cursor-pointer"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="w-16 h-16 bg-[#007FFF] text-white rounded-full flex items-center justify-center mb-5 shadow-lg shadow-[#007FFF]/30">
              <Check className="w-8 h-8 text-white stroke-[3]" />
            </div>

            <h3 className="text-2xl font-bold text-white mb-2">Request Received!</h3>
            <p className="text-white/70 text-xs sm:text-sm max-w-[320px] leading-relaxed mb-6 font-medium">
              Thank you, {formData.name || 'there'}. Our team has received your inquiry and will reach out to you within 24 hours.
            </p>

            <button
              type="button"
              onClick={handleResetForm}
              className="w-full bg-white text-black font-bold py-3.5 rounded-xl hover:bg-[#e5e5e5] transition-colors text-sm cursor-pointer border-none"
            >
              Done
            </button>
          </div>
        </div>
      )}
    </>
  );
}
