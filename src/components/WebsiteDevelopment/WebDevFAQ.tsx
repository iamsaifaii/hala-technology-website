'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Minus, ArrowRight } from 'lucide-react';
import Link from 'next/link';

const webDevFaqs = [
  {
    number: "01",
    question: "How do I choose the right website design company in Dubai?",
    answer: "Look for relevant project experience, a strong portfolio, technical development capabilities and an understanding of SEO and user experience. Also consider their communication process, project scope and post-launch support."
  },
  {
    number: "02",
    question: "How much does professional website design cost in Dubai?",
    answer: "Cost depends on the number of pages, design complexity, platform, integrations and required functionality. A basic business website needs a smaller investment than a customised corporate platform or eCommerce website. We provide a quotation based on your project requirements."
  },
  {
    number: "03",
    question: "How long does it take to develop a business website?",
    answer: "A standard business website takes approximately two to four weeks, depending on its scope. Larger projects with customised functionality, extensive content or third-party integrations may require additional time."
  },
  {
    number: "04",
    question: "Does Hala Technology provide custom web development?",
    answer: "Yes. We develop customised websites based on your business requirements, brand identity, desired features and technical specifications."
  },
  {
    number: "05",
    question: "Can you redesign my existing business website?",
    answer: "Yes. We improve existing websites with updated visual design, better navigation, responsive layouts, content restructuring and technical optimisation."
  },
  {
    number: "06",
    question: "Do you provide WordPress website development?",
    answer: "Yes. We develop WordPress websites for businesses that need flexible, manageable and scalable website solutions."
  },
  {
    number: "07",
    question: "Will my website be optimised for search engines?",
    answer: "We build in essential SEO foundations during development, including mobile responsiveness, structured headings, metadata, URL organisation and technical performance. Achieving search rankings also requires ongoing SEO activity and quality content."
  },
  {
    number: "08",
    question: "Do you provide website development services across the UAE?",
    answer: "Yes. We work with businesses across Dubai and other UAE locations, providing website design and development solutions for different industries."
  },
  {
    number: "09",
    question: "Can you develop an eCommerce website for my business?",
    answer: "Yes. We build eCommerce websites with product catalogues, category structures, shopping cart functionality, payment integrations and user-friendly checkout experiences."
  },
  {
    number: "10",
    question: "Do you provide website maintenance after development?",
    answer: "Yes. We assist with technical maintenance, software updates, website backups, security improvements, content updates and ongoing performance optimisation."
  }
];

export default function WebDevFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="w-full bg-white text-[#111111] py-16 md:py-24 px-4 sm:px-6 lg:px-8 border-b border-[#e5e5e5]">
      <div className="max-w-[1280px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          <div className="lg:col-span-5 flex flex-col items-start lg:sticky lg:top-28">
            <h2 className="font-jakarta font-semibold text-3xl sm:text-4xl md:text-5xl text-[#111111] leading-tight mb-6">
              Website Design &amp; <br className="hidden sm:inline" />
              Development FAQs
            </h2>

            <p className="font-jakarta text-base md:text-lg text-[#555555] leading-relaxed mb-8">
              Answers to common questions about website design and development in Dubai.
            </p>

            <div className="w-full bg-[#f9f9f9] border border-[#e5e5e5] rounded-2xl p-6 sm:p-7 flex flex-col items-start">
              <span className="font-jakarta text-xs font-semibold text-[#007FFF] uppercase tracking-wider mb-2">
                Custom Web Engineering
              </span>
              <h3 className="font-jakarta font-semibold text-lg text-[#111111] mb-2">
                Ready to build or redesign your site?
              </h3>
              <p className="font-jakarta text-xs md:text-sm text-[#666666] leading-relaxed mb-6">
                Our Dubai development team is ready to plan your high-converting web architecture.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-[#007FFF] hover:bg-[#0066CC] transition-colors text-white font-jakarta font-semibold text-xs md:text-sm px-6 py-3 rounded-xl"
              >
                <span>Start Web Project</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-4 w-full">
            {webDevFaqs.map((faq, index) => {
              const isOpen = openIndex === index;

              return (
                <div 
                  key={index} 
                  className={`rounded-2xl border transition-all duration-300 overflow-hidden cursor-pointer ${
                    isOpen 
                      ? 'bg-[#111111] border-[#111111] text-white' 
                      : 'bg-[#f9f9f9] border-[#e5e5e5] text-[#111111]'
                  }`}
                  onClick={() => toggleFAQ(index)}
                >
                  {/* Each question is a real <h3> wrapping the toggle button —
                      the standard accessible accordion pattern. It also makes
                      the questions count as subheadings for SEO tools, which a
                      <span> inside a <button> never did. Only phrasing content
                      (spans) inside the button, so the markup stays valid. */}
                  <h3 className="m-0">
                    <button
                      type="button"
                      id={`webdev-faq-q-${index}`}
                      aria-expanded={isOpen}
                      aria-controls={`webdev-faq-a-${index}`}
                      className="w-full flex items-center justify-between p-5 md:p-6 text-left focus:outline-none"
                    >
                      <span className="flex items-center gap-4 pr-4">
                        <span className={`font-jakarta text-xs md:text-sm font-semibold px-2.5 py-1 rounded-md transition-colors ${
                          isOpen ? 'bg-[#007FFF] text-white' : 'bg-white text-[#111111] border border-[#e5e5e5]'
                        }`}>
                          {faq.number}
                        </span>

                        <span className={`font-jakarta text-base md:text-lg font-semibold transition-colors ${
                          isOpen ? 'text-white' : 'text-[#111111]'
                        }`}>
                          {faq.question}
                        </span>
                      </span>

                      <span className="shrink-0">
                        {isOpen ? (
                          <Minus className="w-5 h-5 text-white" />
                        ) : (
                          <Plus className="w-5 h-5 text-[#111111]" />
                        )}
                      </span>
                    </button>
                  </h3>

                  {/* Answer — ALWAYS rendered, collapsed to height 0 when closed.
                      It used to mount only when opened, so 9 of the 10 answers
                      were missing from the HTML that crawlers and SEO tools
                      read. initial={false} keeps the server HTML collapsed. */}
                  <motion.div
                    id={`webdev-faq-a-${index}`}
                    role="region"
                    aria-labelledby={`webdev-faq-q-${index}`}
                    initial={false}
                    animate={{ height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-6 pt-1 font-jakarta text-xs sm:text-sm md:text-base text-[#CCCCCC] leading-relaxed pl-16">
                      {faq.answer}
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
