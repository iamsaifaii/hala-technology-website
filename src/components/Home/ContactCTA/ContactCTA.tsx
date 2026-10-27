'use client';

import { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowRight, Check, Loader2, Sparkles, X, ShieldCheck, Mail, Copy, CheckCheck } from 'lucide-react';
import ReCAPTCHA from 'react-google-recaptcha';
import Image from 'next/image';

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

  // The Centered White Glassmorphism Form Card
  const formCard = (
    <div className="w-full max-w-[580px] bg-white/95 backdrop-blur-2xl border border-white/80 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.5),0_1px_0_0_rgba(255,255,255,0.8)_inset] rounded-2xl sm:rounded-3xl p-6 sm:p-9 text-slate-900 relative mx-auto">
      {formOnly && (
        <div className="mb-6 text-center pt-1 px-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#007FFF]/10 border border-[#007FFF]/25 text-[#007FFF] text-[11px] font-semibold tracking-wide uppercase mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            Strategic Consultation
          </div>
          <h3 className="font-jakarta text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            Schedule a Free Consultation
          </h3>
          <p className="text-slate-600 text-xs sm:text-sm mt-1 leading-relaxed">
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
            <label htmlFor="contact-first-name" className="text-xs font-semibold text-slate-700">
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
              className="w-full bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl px-4 py-3 text-xs sm:text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:bg-white focus:border-[#007FFF] focus:ring-2 focus:ring-[#007FFF]/20 focus:outline-none transition-all shadow-sm"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="contact-last-name" className="text-xs font-semibold text-slate-700">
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
              className="w-full bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl px-4 py-3 text-xs sm:text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:bg-white focus:border-[#007FFF] focus:ring-2 focus:ring-[#007FFF]/20 focus:outline-none transition-all shadow-sm"
            />
          </div>
        </div>

        {/* Row 2: Business Email Address */}
        <div className="flex flex-col gap-1.5">
          <label htmlFor="contact-email" className="text-xs font-semibold text-slate-700">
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
            className="w-full bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl px-4 py-3 text-xs sm:text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:bg-white focus:border-[#007FFF] focus:ring-2 focus:ring-[#007FFF]/20 focus:outline-none transition-all shadow-sm"
          />
        </div>

        {/* Row 3: Phone / WhatsApp Number */}
        <div className="flex flex-col gap-1.5">
          <label htmlFor="contact-phone" className="text-xs font-semibold text-slate-700">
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
            className="w-full bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl px-4 py-3 text-xs sm:text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:bg-white focus:border-[#007FFF] focus:ring-2 focus:ring-[#007FFF]/20 focus:outline-none transition-all shadow-sm"
          />
        </div>

        {/* Row 4: Service Interested In */}
        <div className="flex flex-col gap-1.5">
          <label htmlFor="contact-service" className="text-xs font-semibold text-slate-700">
            Service Interested In <span className="text-[#007FFF]">*</span>
          </label>
          <select
            id="contact-service"
            name="service"
            data-name="service"
            required
            value={formData.service}
            onChange={(e) => setFormData({ ...formData, service: e.target.value })}
            className="w-full bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl px-4 py-3 text-xs sm:text-sm text-[#0F172A] focus:bg-white focus:border-[#007FFF] focus:ring-2 focus:ring-[#007FFF]/20 focus:outline-none transition-all cursor-pointer shadow-sm"
          >
            {SERVICE_OPTIONS.map((opt) => (
              <option key={opt} value={opt} className="bg-white text-[#0F172A] py-1">
                {opt}
              </option>
            ))}
          </select>
        </div>

        {/* Row 5: Estimated Budget */}
        <div className="flex flex-col gap-1.5">
          <label htmlFor="contact-budget" className="text-xs font-semibold text-slate-700">
            Estimated Budget
          </label>
          <select
            id="contact-budget"
            name="budget"
            data-name="budget"
            value={formData.budget}
            onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
            className="w-full bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl px-4 py-3 text-xs sm:text-sm text-[#0F172A] focus:bg-white focus:border-[#007FFF] focus:ring-2 focus:ring-[#007FFF]/20 focus:outline-none transition-all cursor-pointer shadow-sm"
          >
            <option value="" className="bg-white text-slate-400">
              Select estimated budget (optional)
            </option>
            {BUDGET_OPTIONS.map((b) => (
              <option key={b} value={b} className="bg-white text-[#0F172A] py-1">
                {b}
              </option>
            ))}
          </select>
        </div>

        {/* Row 6: Your Message */}
        <div className="flex flex-col gap-1.5">
          <label htmlFor="contact-message" className="text-xs font-semibold text-slate-700">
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
            className="w-full bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl px-4 py-3 text-xs sm:text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:bg-white focus:border-[#007FFF] focus:ring-2 focus:ring-[#007FFF]/20 focus:outline-none transition-all resize-none shadow-sm"
          />
        </div>

        {/* Row 7: Google reCAPTCHA v2 (Light Theme, Centered) */}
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
              theme="light"
            />
          </div>
        </div>

        {/* Error Notification */}
        {errorMsg && (
          <p className="text-rose-700 bg-rose-50 border border-rose-200/80 text-[12px] text-center font-medium py-2.5 px-3.5 rounded-lg animate-in fade-in">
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
        <p className="text-slate-500 text-[11px] text-center flex items-center justify-center gap-1.5 pt-1">
          <ShieldCheck className="w-3.5 h-3.5 text-slate-400" />
          <span>This site is protected by reCAPTCHA and your data is kept strictly confidential.</span>
        </p>
      </form>
    </div>
  );

  // Success modal markup (reusable)
  const successModalMarkup = showSuccessModal && (
    <div className="fixed inset-0 z-[100] bg-black/85 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="bg-white/95 backdrop-blur-2xl border border-white/80 rounded-3xl p-6 sm:p-8 max-w-[420px] w-full text-center flex flex-col items-center relative animate-in zoom-in-95 duration-200 shadow-2xl">
        <button
          type="button"
          onClick={handleResetForm}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-700 p-1 rounded-full hover:bg-slate-100 transition-colors border-none cursor-pointer"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="w-16 h-16 bg-[#007FFF] text-white rounded-full flex items-center justify-center mb-5 shadow-lg shadow-[#007FFF]/30">
          <Check className="w-8 h-8 text-white stroke-[3]" />
        </div>

        <h3 className="text-2xl font-bold text-slate-900 mb-2">Request Received!</h3>
        <p className="text-slate-600 text-xs sm:text-sm max-w-[320px] leading-relaxed mb-6 font-medium">
          Thank you, {formData.firstName || 'there'}. Our strategic team has received your inquiry and will reach out to you within 24 hours.
        </p>

        <button
          type="button"
          onClick={handleResetForm}
          className="w-full bg-[#0F172A] hover:bg-black text-white font-bold py-3.5 rounded-xl transition-colors text-sm cursor-pointer border-none shadow-md"
        >
          Done
        </button>
      </div>
    </div>
  );

  // If used inside Hero modal popup
  if (formOnly) {
    return (
      <>
        {formCard}
        {successModalMarkup}
      </>
    );
  }

  // Section content layout
  const sectionContent = (
    <div className="w-full max-w-[840px] flex flex-col items-center text-center relative z-10">
      {/* Hala Logo */}
      <div className="flex items-center justify-center mb-6 sm:mb-8">
        <Image
          src="/hala-logo/halalogo.png"
          alt="Hala Logo"
          width={80}
          height={26}
          style={{ width: 'auto', height: '26px' }}
          priority
          className="brightness-0 invert"
        />
      </div>

      <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-white text-xs font-semibold mb-4 sm:mb-6">
        <Sparkles className="w-3.5 h-3.5 text-[#007FFF]" /> 15-Minute Free Strategy Call
      </div>

      <h2 className="font-jakarta font-bold text-3xl sm:text-5xl md:text-[58px] leading-[1.08] tracking-tight mb-2 text-white">
        See if Hala is<br />
        the right fit for you
      </h2>
      <h2 className="font-jakarta text-[30px] sm:text-[44px] md:text-[56px] leading-[1] text-white/90 mb-4 sm:mb-6">
        (it totally is)
      </h2>

      <p className="text-white/70 text-sm sm:text-base md:text-lg max-w-[440px] leading-relaxed font-medium mb-10 sm:mb-12">
        Schedule a quick, 15-minute guided walkthrough with our team.
      </p>

      {/* Centered White Glassmorphism Form Card */}
      {formCard}
    </div>
  );

  // Full Landing Page Section: Centered Layout with White Glassmorphism Card
  return (
    <>
      {contained ? (
        <section className="bg-white w-full px-3 sm:px-8 md:px-12 lg:px-16 py-8 md:py-16 flex justify-center">
          <div className="w-full bg-[#000000] text-white rounded-[24px] sm:rounded-[36px] md:rounded-[44px] px-4 sm:px-8 md:px-12 py-12 md:py-20 relative overflow-hidden flex justify-center border border-[#222222]">
            {/* Subtle ambient gradient glow in background */}
            <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-[#007FFF]/15 blur-[130px] rounded-full pointer-events-none select-none" />
            {sectionContent}
          </div>
        </section>
      ) : (
        <section className="bg-[#000000] text-white w-full py-16 sm:py-24 px-4 sm:px-6 md:px-8 lg:px-12 relative overflow-hidden flex flex-col items-center justify-center border-t border-[#161616]">
          {/* Subtle ambient gradient glow in background */}
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-[#007FFF]/12 blur-[130px] rounded-full pointer-events-none select-none" />
          {sectionContent}
        </section>
      )}

      {/* Landing Page Success Modal */}
      {successModalMarkup}
    </>
  );
}
