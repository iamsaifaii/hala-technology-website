'use client';

import { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowRight, Check, Loader2, Sparkles, X, ShieldCheck, Mail, Copy, CheckCheck } from 'lucide-react';
import ReCAPTCHA from 'react-google-recaptcha';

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
  'AI Agents & Custom Automation',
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
    firstName: '',
    lastName: '',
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
  const [copied, setCopied] = useState(false);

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

  const handleCopyEmail = () => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText('Contact@halatechnology.ae');
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!captchaToken) {
      setErrorMsg('Please verify you are human by checking the reCAPTCHA box.');
      return;
    }

    const fullName = `${formData.firstName} ${formData.lastName}`.trim();
    if (!fullName) {
      setErrorMsg('Please enter your name.');
      return;
    }

    setErrorMsg('');
    setIsSubmitting(true);

    try {
      const res = await fetch('/api/book', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: fullName,
          firstName: formData.firstName.trim(),
          lastName: formData.lastName.trim(),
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
      firstName: '',
      lastName: '',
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

  // The Centered Form Card (matches proportion and alignment of the reference)
  const formCard = (
    <div className="w-full max-w-[580px] bg-[#141414] border border-[#282828] rounded-2xl sm:rounded-3xl p-6 sm:p-9 shadow-2xl relative mx-auto">
      {formOnly && (
        <div className="mb-6 text-center">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#007FFF]/10 border border-[#007FFF]/30 text-[#007FFF] text-[11px] font-semibold tracking-wide uppercase mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            Strategic Consultation
          </div>
          <h3 className="font-jakarta text-xl sm:text-2xl font-bold text-white tracking-tight">
            Schedule a Free Consultation
          </h3>
          <p className="text-white/60 text-xs sm:text-sm mt-1 leading-relaxed">
            Fill in your details below and our team will get back to you shortly.
          </p>
        </div>
      )}

      <form
        id="contact-form"
        name="contact-form"
        data-form-name="Consultation Request Form"
        data-formid="contact-form"
        data-title="Consultation Request Form"
        aria-label="Consultation Request Form"
        onSubmit={handleSubmit}
        className="flex flex-col gap-4 text-left"
      >
        {/* Row 1: First Name & Last Name */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="contact-first-name" className="text-xs font-semibold text-white/90">
              First Name <span className="text-[#007FFF]">*</span>
            </label>
            <input
              id="contact-first-name"
              name="first_name"
              data-name="first_name"
              type="text"
              required
              autoComplete="given-name"
              placeholder="First Name *"
              value={formData.firstName}
              onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
              className="w-full bg-[#1C1C1C] border border-[#2D2D2D] rounded-xl px-4 py-3 text-xs sm:text-sm text-white focus:border-[#007FFF] focus:outline-none transition-colors placeholder:text-white/35"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="contact-last-name" className="text-xs font-semibold text-white/90">
              Last Name <span className="text-[#007FFF]">*</span>
            </label>
            <input
              id="contact-last-name"
              name="last_name"
              data-name="last_name"
              type="text"
              required
              autoComplete="family-name"
              placeholder="Last Name *"
              value={formData.lastName}
              onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
              className="w-full bg-[#1C1C1C] border border-[#2D2D2D] rounded-xl px-4 py-3 text-xs sm:text-sm text-white focus:border-[#007FFF] focus:outline-none transition-colors placeholder:text-white/35"
            />
          </div>
        </div>

        {/* Row 2: Business Email Address */}
        <div className="flex flex-col gap-1.5">
          <label htmlFor="contact-email" className="text-xs font-semibold text-white/90">
            Business Email Address <span className="text-[#007FFF]">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            data-name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="name@company.com"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="w-full bg-[#1C1C1C] border border-[#2D2D2D] rounded-xl px-4 py-3 text-xs sm:text-sm text-white focus:border-[#007FFF] focus:outline-none transition-colors placeholder:text-white/35"
          />
        </div>

        {/* Row 3: Phone / WhatsApp Number */}
        <div className="flex flex-col gap-1.5">
          <label htmlFor="contact-phone" className="text-xs font-semibold text-white/90">
            Phone / WhatsApp Number <span className="text-[#007FFF]">*</span>
          </label>
          <input
            id="contact-phone"
            name="phone"
            data-name="phone"
            type="tel"
            required
            autoComplete="tel"
            placeholder="+971 50 123 4567"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            className="w-full bg-[#1C1C1C] border border-[#2D2D2D] rounded-xl px-4 py-3 text-xs sm:text-sm text-white focus:border-[#007FFF] focus:outline-none transition-colors placeholder:text-white/35"
          />
        </div>

        {/* Row 4: Service Interested In */}
        <div className="flex flex-col gap-1.5">
          <label htmlFor="contact-service" className="text-xs font-semibold text-white/90">
            Service Interested In <span className="text-[#007FFF]">*</span>
          </label>
          <select
            id="contact-service"
            name="service"
            data-name="service"
            required
            value={formData.service}
            onChange={(e) => setFormData({ ...formData, service: e.target.value })}
            className="w-full bg-[#1C1C1C] border border-[#2D2D2D] rounded-xl px-4 py-3 text-xs sm:text-sm text-white focus:border-[#007FFF] focus:outline-none transition-colors cursor-pointer"
          >
            {SERVICE_OPTIONS.map((opt) => (
              <option key={opt} value={opt} className="bg-[#1C1C1C] text-white">
                {opt}
              </option>
            ))}
          </select>
        </div>

        {/* Row 5: Estimated Budget */}
        <div className="flex flex-col gap-1.5">
          <label htmlFor="contact-budget" className="text-xs font-semibold text-white/90">
            Estimated Budget
          </label>
          <select
            id="contact-budget"
            name="budget"
            data-name="budget"
            value={formData.budget}
            onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
            className="w-full bg-[#1C1C1C] border border-[#2D2D2D] rounded-xl px-4 py-3 text-xs sm:text-sm text-white focus:border-[#007FFF] focus:outline-none transition-colors cursor-pointer"
          >
            <option value="" className="bg-[#1C1C1C] text-white/50">
              Select estimated budget (optional)
            </option>
            {BUDGET_OPTIONS.map((b) => (
              <option key={b} value={b} className="bg-[#1C1C1C] text-white">
                {b}
              </option>
            ))}
          </select>
        </div>

        {/* Row 6: Your Message */}
        <div className="flex flex-col gap-1.5">
          <label htmlFor="contact-message" className="text-xs font-semibold text-white/90">
            Your Message
          </label>
          <textarea
            id="contact-message"
            name="message"
            data-name="message"
            rows={3}
            placeholder="Tell us about your brand, current challenges, or goals..."
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            className="w-full bg-[#1C1C1C] border border-[#2D2D2D] rounded-xl px-4 py-3 text-xs sm:text-sm text-white focus:border-[#007FFF] focus:outline-none transition-colors placeholder:text-white/35 resize-none"
          />
        </div>

        {/* Row 7: Google reCAPTCHA v2 (Centered) */}
        <div className="pt-1 flex justify-center">
          <div className="transform scale-[0.90] sm:scale-100 origin-center">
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

        {/* Error Notification */}
        {errorMsg && (
          <p className="text-red-400 bg-red-950/40 border border-red-800/50 text-[12px] text-center font-medium py-2.5 px-3.5 rounded-lg animate-in fade-in">
            {errorMsg}
          </p>
        )}

        {/* Row 8: Big Prominent Submit Button */}
        <button
          type="submit"
          data-submission-type="submit"
          disabled={isSubmitting}
          className="mt-1 w-full bg-[#007FFF] hover:bg-[#0066CC] active:scale-[0.98] text-white font-bold text-sm sm:text-base py-4 px-6 rounded-xl transition-all duration-200 flex items-center justify-center gap-2 shadow-lg shadow-[#007FFF]/30 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer border-none"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin text-white" />
              <span>Transmitting Request...</span>
            </>
          ) : (
            <>
              <span>Submit Request</span>
              <ArrowRight className="w-4 h-4 stroke-[2.5]" />
            </>
          )}
        </button>

        {/* Row 9: Privacy note */}
        <p className="text-white/45 text-[11px] text-center flex items-center justify-center gap-1.5 pt-1">
          <ShieldCheck className="w-3.5 h-3.5 text-white/50" />
          <span>This site is protected by reCAPTCHA and your data is kept strictly confidential.</span>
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
                Thank you, {formData.firstName || 'there'}. Our strategic team has received your inquiry and will reach out to you within 24 hours.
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

  // Full Landing Page Section: Centered Layout (Proportion & Alignment like reference)
  return (
    <>
      <section className="bg-[#000000] text-white w-full py-16 sm:py-24 px-4 sm:px-6 md:px-8 lg:px-12 relative overflow-hidden flex flex-col items-center justify-center border-t border-[#161616]">
        {/* Subtle ambient gradient glow in background */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-[#007FFF]/10 blur-[130px] rounded-full pointer-events-none select-none" />

        <div className="w-full max-w-[840px] flex flex-col items-center text-center relative z-10">
          
          {/* Centered Top Headline */}
          <h2 className="font-jakarta font-bold text-[36px] sm:text-[48px] md:text-[56px] lg:text-[62px] leading-[1.08] tracking-tight text-white mb-4">
            Have a question? <br />
            <span className="text-white/90">Let&apos;s get it answered</span>
          </h2>

          <p className="text-white/70 text-sm sm:text-base md:text-lg max-w-[540px] leading-relaxed font-medium mb-8 sm:mb-10">
            One of our senior consultants will contact you shortly. Here&apos;s what you can expect:
          </p>

          {/* 3 Expectation Value Props (Centered Horizontal Row) */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 max-w-[760px] w-full mb-10 sm:mb-12">
            <div className="flex flex-col items-center text-center gap-2.5">
              <div className="w-10 h-10 rounded-full bg-[#007FFF]/15 border border-[#007FFF]/40 flex items-center justify-center text-[#007FFF] shadow-md shadow-[#007FFF]/20">
                <Check className="w-5 h-5 stroke-[2.5]" />
              </div>
              <p className="text-xs sm:text-sm text-white/80 font-medium max-w-[210px] leading-snug">
                Schedule time with our strategic advisory team
              </p>
            </div>

            <div className="flex flex-col items-center text-center gap-2.5">
              <div className="w-10 h-10 rounded-full bg-[#007FFF]/15 border border-[#007FFF]/40 flex items-center justify-center text-[#007FFF] shadow-md shadow-[#007FFF]/20">
                <Check className="w-5 h-5 stroke-[2.5]" />
              </div>
              <p className="text-xs sm:text-sm text-white/80 font-medium max-w-[210px] leading-snug">
                Explore real case studies from companies like yours
              </p>
            </div>

            <div className="flex flex-col items-center text-center gap-2.5">
              <div className="w-10 h-10 rounded-full bg-[#007FFF]/15 border border-[#007FFF]/40 flex items-center justify-center text-[#007FFF] shadow-md shadow-[#007FFF]/20">
                <Check className="w-5 h-5 stroke-[2.5]" />
              </div>
              <p className="text-xs sm:text-sm text-white/80 font-medium max-w-[210px] leading-snug">
                Learn how Hala scales your revenue and brand
              </p>
            </div>
          </div>

          {/* "OR REACH US DIRECTLY" Pill */}
          <div className="flex flex-col items-center gap-2 mb-10 sm:mb-12">
            <span className="text-[11px] font-bold tracking-[0.18em] text-white/40 uppercase">
              Or reach us directly
            </span>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2.5 px-4 sm:px-5 py-2.5 rounded-2xl bg-[#141414] hover:bg-[#1C1C1C] border border-[#2B2B2B] hover:border-[#007FFF]/50 text-white text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer shadow-sm group"
              title="Click to copy email address"
            >
              <Mail className="w-4 h-4 text-[#007FFF]" />
              <span>Contact@halatechnology.ae</span>
              {copied ? (
                <CheckCheck className="w-3.5 h-3.5 text-emerald-400" />
              ) : (
                <Copy className="w-3.5 h-3.5 text-white/40 group-hover:text-white transition-colors" />
              )}
            </button>
            {copied && (
              <span className="text-[11px] text-emerald-400 font-medium animate-in fade-in">
                Copied to clipboard!
              </span>
            )}
          </div>

          {/* Centered Form Card (Middle of the layout) */}
          {formCard}

        </div>
      </section>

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
              Thank you, {formData.firstName || 'there'}. Our strategic team has received your inquiry and will reach out to you within 24 hours.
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
