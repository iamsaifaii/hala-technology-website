'use client';

import Link from 'next/link';

import Image from 'next/image';
import { ArrowRight } from 'lucide-react';

export default function TrustedSection() {
  return (
    <section className="relative w-full bg-white py-20 lg:py-32 px-6 overflow-hidden rounded-t-[40px] md:rounded-t-[60px] z-20 -mt-8 md:-mt-10">
      <div className="max-w-[1280px] mx-auto flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
        
        {/* Text Content */}
        <div className="flex-1 text-left flex flex-col items-start max-w-2xl lg:max-w-none">
          <h2 className="font-jakarta text-3xl sm:text-4xl lg:text-5xl font-bold text-[#111111] leading-[1.2] mb-6">
            Strategic Website Design That Puts Your Business First
          </h2>
          
          <p className="font-jakarta text-base sm:text-lg text-[#555555] leading-relaxed mb-6">
            A successful business website should do more than display information. It should communicate your value proposition, establish trust and guide visitors towards meaningful actions &mdash; from the homepage layout to the placement of contact forms.
          </p>
          
          <p className="font-jakarta text-base sm:text-lg text-[#555555] leading-relaxed mb-10">
            We study your services, target audience and industry positioning first, then build a website structure that communicates your strengths and gives you the flexibility to grow. Our Website Design Company in Dubai services include custom and corporate website design, eCommerce stores, WordPress development, landing pages and website redesigns.
          </p>

          <Link href="/contact" className="inline-flex items-center gap-2 bg-[#007FFF] hover:bg-[#0066CC] active:scale-[0.98] transition-all duration-200 text-white font-jakarta font-semibold text-base px-8 py-4 rounded-xl w-fit">
            Get Started
            <ArrowRight size={18} />
          </Link>
        </div>

        {/* Image / Placeholder Side */}
        <div className="flex-1 w-full flex justify-center lg:justify-end relative">
          <div className="relative w-full max-w-[600px] aspect-[4/3] rounded-3xl overflow-hidden border border-gray-100 bg-[#F4F5F7] flex items-center justify-center">
            <Image 
              src="/website mockup images/feature-image.png" 
              alt="Trusted Web Design" 
              fill 
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover" 
            />
          </div>
        </div>

      </div>
    </section>
  );
}
