import { Gauge, Compass, Smartphone, MousePointerClick, SearchCheck, ShieldCheck, CheckCircle2 } from 'lucide-react';

const performanceFactors = [
  {
    title: 'Loading Speed',
    description: 'Efficient implementation and optimised media improve loading performance.',
    icon: Gauge,
  },
  {
    title: 'Navigation',
    description: 'Clear menus and organised page structures make information easy to find.',
    icon: Compass,
  },
  {
    title: 'Mobile Usability',
    description: 'Responsive layouts deliver a consistent browsing experience across devices.',
    icon: Smartphone,
  },
  {
    title: 'Conversion Elements',
    description: 'Contact forms, enquiry buttons and calls to action help visitors take the next step.',
    icon: MousePointerClick,
  },
  {
    title: 'Technical SEO',
    description: 'Search-friendly architecture supports crawling, indexing and content discovery.',
    icon: SearchCheck,
  },
  {
    title: 'Website Security',
    description: 'Appropriate security measures help protect website functionality and business information.',
    icon: ShieldCheck,
  },
];

const marketingIntegration = [
  'SEO-friendly page structures and content organisation',
  'Landing pages developed for Google Ads campaigns',
  'Strategic internal linking between relevant service pages',
  'Clear calls to action for lead generation',
  'Analytics and conversion tracking where required',
  'Content structures aligned with relevant search intent',
];

export default function PerformanceAndMarketing() {
  return (
    <section className="w-full bg-white text-[#111111] py-20 md:py-28 px-4 sm:px-6 md:px-8 lg:px-12 border-t border-[#EEEEEE]">
      <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">

        {/* Performance factors */}
        <div className="lg:col-span-7">
          <span className="text-xs font-bold tracking-[0.2em] text-[#007FFF] uppercase mb-4 inline-block">
            WEB DEVELOPMENT DUBAI
          </span>
          <h2 className="font-jakarta font-bold text-3xl sm:text-4xl md:text-[44px] text-[#111111] tracking-tight leading-[1.15] mb-5">
            Built for Performance, Usability and Conversions
          </h2>
          <p className="font-jakarta text-base sm:text-lg text-[#666666] font-medium leading-relaxed mb-10">
            A visually attractive website is only one part of a successful digital strategy. Our web development Dubai approach considers the complete user journey, from the first page visit to the final enquiry or purchase.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-7">
            {performanceFactors.map(({ title, description, icon: Icon }) => (
              <div key={title} className="flex gap-4 items-start">
                <div className="w-10 h-10 shrink-0 rounded-xl bg-[#111111] flex items-center justify-center">
                  <Icon className="w-[18px] h-[18px] text-white stroke-[2.2]" />
                </div>
                <div>
                  <h3 className="font-jakarta font-bold text-base text-[#111111] tracking-tight mb-1">
                    {title}
                  </h3>
                  <p className="font-jakarta text-sm text-[#666666] font-medium leading-relaxed">
                    {description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* SEO & marketing integration */}
        <div className="lg:col-span-5 bg-[#111111] rounded-[24px] md:rounded-[28px] p-7 sm:p-9 lg:sticky lg:top-28">
          <span className="text-xs font-bold tracking-[0.2em] text-[#007FFF] uppercase mb-4 inline-block">
            SEO &amp; DIGITAL MARKETING
          </span>
          <h3 className="font-jakarta font-bold text-2xl sm:text-[28px] text-white tracking-tight leading-tight mb-4">
            Integrating Website Design with Your Marketing
          </h3>
          <p className="font-jakarta text-sm sm:text-base text-white/60 font-medium leading-relaxed mb-7">
            Your website should support your wider strategy &mdash; search engine optimisation, paid advertising, social media campaigns and other customer acquisition activities.
          </p>

          <ul className="flex flex-col gap-3.5 mb-7">
            {marketingIntegration.map((item) => (
              <li key={item} className="flex gap-3 items-start">
                <CheckCircle2 className="w-[18px] h-[18px] text-[#007FFF] shrink-0 mt-0.5 stroke-[2.4]" />
                <span className="font-jakarta text-sm sm:text-[15px] text-white/85 font-medium leading-snug">
                  {item}
                </span>
              </li>
            ))}
          </ul>

          <p className="font-jakarta text-sm text-white/50 font-medium leading-relaxed border-t border-white/10 pt-6">
            The result is a consistent customer journey, from discovering your brand through search to submitting an enquiry on your website.
          </p>
        </div>

      </div>
    </section>
  );
}
