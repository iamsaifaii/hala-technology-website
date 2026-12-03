import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function ClosingCTA() {
  return (
    <section className="w-full bg-white text-[#111111] py-16 md:py-24 px-4 sm:px-6 md:px-8 lg:px-12">
      <div className="max-w-[1100px] mx-auto bg-[#007FFF] rounded-[28px] md:rounded-[36px] px-7 py-12 sm:px-12 md:px-16 md:py-16 text-center relative overflow-hidden">
        {/* Soft highlight */}
        <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-white/10 blur-2xl pointer-events-none" />

        <h2 className="relative font-jakarta font-bold text-3xl sm:text-4xl md:text-5xl text-white tracking-tight leading-[1.15] mb-5 max-w-3xl mx-auto">
          Build a Stronger Digital Presence with Hala Technology
        </h2>
        <p className="relative font-jakarta text-base sm:text-lg text-white/85 font-medium leading-relaxed max-w-2xl mx-auto mb-9">
          From corporate websites and customised platforms to eCommerce stores and conversion-focused landing pages, we turn your requirements into practical digital solutions. If you are looking for a reliable Website Design Company in Dubai, let&apos;s build a website that supports your brand and prepares your business for long-term growth.
        </p>

        <Link
          href="/contact"
          className="relative inline-flex items-center gap-2 bg-white text-[#111111] hover:bg-[#111111] hover:text-white transition-colors font-jakarta font-bold text-sm sm:text-base px-7 py-4 rounded-full shadow-lg"
        >
          Let&apos;s Build Your Business Website
          <ArrowRight className="w-4 h-4 stroke-[2.5]" />
        </Link>
        <p className="relative font-jakarta text-xs sm:text-sm text-white/70 font-medium mt-5">
          Discuss your project, explore the right development solution and request a customised quotation.
        </p>
      </div>
    </section>
  );
}
